package com.homyy.service;

import com.homyy.dto.ListingDtos.ListingCardDto;
import com.homyy.dto.ReviewDtos.*;
import com.homyy.exception.BadRequestException;
import com.homyy.exception.NotFoundException;
import com.homyy.model.ApplicationStatus;
import com.homyy.model.Review;
import com.homyy.model.Role;
import com.homyy.model.User;
import com.homyy.repository.ListingApplicationRepository;
import com.homyy.repository.ReviewRepository;
import com.homyy.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ReviewService {

    private final ReviewRepository reviewRepository;
    private final UserRepository userRepository;
    private final ListingApplicationRepository applicationRepository;
    private final ListingService listingService;

    public ReviewService(ReviewRepository reviewRepository,
                         UserRepository userRepository,
                         ListingApplicationRepository applicationRepository,
                         ListingService listingService) {
        this.reviewRepository = reviewRepository;
        this.userRepository = userRepository;
        this.applicationRepository = applicationRepository;
        this.listingService = listingService;
    }

    @Transactional
    public ReviewDto create(Long landlordId, ReviewRequest request, User reviewer) {
        User landlord = userRepository.findById(landlordId)
                .orElseThrow(() -> new NotFoundException("Kullanıcı bulunamadı."));

        if (landlord.getRole() != Role.EV_SAHIBI) {
            throw new BadRequestException("Sadece ev sahipleri değerlendirilebilir.");
        }
        if (reviewer.getRole() != Role.OGRENCI) {
            throw new BadRequestException("Sadece öğrenciler değerlendirme yapabilir.");
        }
        if (reviewer.getId().equals(landlordId)) {
            throw new BadRequestException("Kendinizi değerlendiremezsiniz.");
        }
        if (reviewRepository.existsByLandlordIdAndReviewerId(landlordId, reviewer.getId())) {
            throw new BadRequestException("Bu ev sahibini zaten değerlendirdiniz.");
        }

        boolean hasAcceptedApplication = applicationRepository
                .findByApplicantIdOrderByCreatedAtDesc(reviewer.getId()).stream()
                .anyMatch(a -> a.getStatus() == ApplicationStatus.KABUL_EDILDI
                        && a.getListing().getOwner().getId().equals(landlordId));
        if (!hasAcceptedApplication) {
            throw new BadRequestException(
                    "Değerlendirme yapabilmek için bu ev sahibinin kabul ettiği bir başvurunuz olmalı.");
        }

        Review review = Review.builder()
                .landlord(landlord)
                .reviewer(reviewer)
                .rating(request.rating())
                .comment(request.comment())
                .build();
        return ReviewDto.from(reviewRepository.save(review));
    }

    @Transactional(readOnly = true)
    public LandlordProfileDto landlordProfile(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new NotFoundException("Kullanıcı bulunamadı."));

        List<ReviewDto> reviews = reviewRepository
                .findByLandlordIdOrderByCreatedAtDesc(userId)
                .stream().map(ReviewDto::from).toList();

        List<ListingCardDto> listings = listingService.findByOwner(userId);

        double average = Math.round(reviewRepository.averageRating(userId) * 10.0) / 10.0;

        return new LandlordProfileDto(user.getId(), user.getFullName(), user.getBio(),
                user.getRole().name(), average, reviewRepository.countByLandlordId(userId),
                listings, reviews);
    }
}
