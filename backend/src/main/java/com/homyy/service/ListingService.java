package com.homyy.service;

import com.homyy.dto.ListingDtos.*;
import com.homyy.exception.ForbiddenException;
import com.homyy.exception.NotFoundException;
import com.homyy.model.*;
import com.homyy.repository.*;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.util.List;

@Service
public class ListingService {

    private final ListingRepository listingRepository;
    private final ListingDailyViewRepository viewRepository;
    private final ReviewRepository reviewRepository;

    public ListingService(ListingRepository listingRepository,
                          ListingDailyViewRepository viewRepository,
                          ReviewRepository reviewRepository) {
        this.listingRepository = listingRepository;
        this.viewRepository = viewRepository;
        this.reviewRepository = reviewRepository;
    }

    @Transactional(readOnly = true)
    public Page<ListingCardDto> search(ListingType type, String query, int page, int size) {
        var pageable = PageRequest.of(Math.max(page, 0), Math.min(Math.max(size, 1), 50));
        String q = (query == null || query.isBlank()) ? null : query.trim();

        Page<Listing> result;
        if (type == null && q == null) {
            result = listingRepository.findByActiveTrueOrderByCreatedAtDesc(pageable);
        } else if (type != null && q == null) {
            result = listingRepository.findByActiveTrueAndTypeOrderByCreatedAtDesc(type, pageable);
        } else if (type == null) {
            result = listingRepository.searchByText(q, pageable);
        } else {
            result = listingRepository.searchByTextAndType(type, q, pageable);
        }
        return result.map(ListingCardDto::from);
    }

    @Transactional
    public ListingDetailDto getDetailAndCountView(Long id) {
        Listing listing = listingRepository.findById(id)
                .filter(Listing::isActive)
                .orElseThrow(() -> new NotFoundException("İlan bulunamadı veya yayından kaldırılmış."));

        long todayViews = incrementTodayViews(listing);

        User owner = listing.getOwner();
        OwnerSummary ownerSummary = new OwnerSummary(
                owner.getId(), owner.getFullName(), owner.getRole().name(),
                Math.round(reviewRepository.averageRating(owner.getId()) * 10.0) / 10.0,
                reviewRepository.countByLandlordId(owner.getId()));

        List<String> photoUrls = listing.getPhotos().stream().map(ListingPhoto::getUrl).toList();

        return new ListingDetailDto(listing.getId(), listing.getType(), listing.getTitle(),
                listing.getDescription(), listing.getPrice(), listing.getCity(),
                listing.getDistrict(), listing.getRoomCount(), listing.getSizeSquareMeters(),
                listing.getFurnished(), photoUrls, ownerSummary, todayViews,
                listing.getCreatedAt());
    }

    private long incrementTodayViews(Listing listing) {
        LocalDate today = LocalDate.now();
        ListingDailyView view = viewRepository
                .findByListingIdAndViewDate(listing.getId(), today)
                .orElseGet(() -> ListingDailyView.builder()
                        .listing(listing).viewDate(today).viewCount(0).build());
        view.setViewCount(view.getViewCount() + 1);
        viewRepository.save(view);
        return view.getViewCount();
    }

    @Transactional
    public ListingCardDto create(ListingRequest request, User owner) {
        // Business rule: only landlords or students may post EV_ODA;
        // roommate and item listings are open to everyone as well.
        Listing listing = Listing.builder()
                .type(request.type())
                .title(request.title().trim())
                .description(request.description().trim())
                .price(request.price())
                .city(request.city().trim())
                .district(request.district().trim())
                .roomCount(request.roomCount())
                .sizeSquareMeters(request.sizeSquareMeters())
                .furnished(request.furnished())
                .owner(owner)
                .build();

        int order = 0;
        for (String url : request.photoUrls()) {
            listing.getPhotos().add(ListingPhoto.builder()
                    .url(url).sortOrder(order++).listing(listing).build());
        }
        return ListingCardDto.from(listingRepository.save(listing));
    }

    @Transactional(readOnly = true)
    public List<ListingCardDto> findByOwner(Long ownerId) {
        return listingRepository.findByOwnerIdAndActiveTrueOrderByCreatedAtDesc(ownerId)
                .stream().map(ListingCardDto::from).toList();
    }

    @Transactional
    public void deactivate(Long listingId, Long requesterId) {
        Listing listing = listingRepository.findById(listingId)
                .orElseThrow(() -> new NotFoundException("İlan bulunamadı."));
        if (!listing.getOwner().getId().equals(requesterId)) {
            throw new ForbiddenException("Sadece kendi ilanınızı yayından kaldırabilirsiniz.");
        }
        listing.setActive(false);
        listingRepository.save(listing);
    }
}
