package com.homyy.service;

import com.homyy.dto.ApplicationDtos.*;
import com.homyy.exception.BadRequestException;
import com.homyy.exception.ForbiddenException;
import com.homyy.exception.NotFoundException;
import com.homyy.model.*;
import com.homyy.repository.*;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ApplicationService {

    private final ListingApplicationRepository applicationRepository;
    private final ListingRepository listingRepository;
    private final ChatRoomRepository chatRoomRepository;

    public ApplicationService(ListingApplicationRepository applicationRepository,
                              ListingRepository listingRepository,
                              ChatRoomRepository chatRoomRepository) {
        this.applicationRepository = applicationRepository;
        this.listingRepository = listingRepository;
        this.chatRoomRepository = chatRoomRepository;
    }

    @Transactional
    public ApplicationDto apply(Long listingId, ApplyRequest request, User applicant) {
        Listing listing = listingRepository.findById(listingId)
                .filter(Listing::isActive)
                .orElseThrow(() -> new NotFoundException("İlan bulunamadı veya yayından kaldırılmış."));

        if (listing.getOwner().getId().equals(applicant.getId())) {
            throw new BadRequestException("Kendi ilanınıza başvuramazsınız.");
        }
        if (applicationRepository.existsByListingIdAndApplicantId(listingId, applicant.getId())) {
            throw new BadRequestException("Bu ilana zaten başvurdunuz.");
        }

        ListingApplication application = ListingApplication.builder()
                .listing(listing)
                .applicant(applicant)
                .message(request.message())
                .build();
        return ApplicationDto.from(applicationRepository.save(application), null);
    }

    @Transactional(readOnly = true)
    public List<ApplicationDto> myApplications(Long userId) {
        return applicationRepository.findByApplicantIdOrderByCreatedAtDesc(userId)
                .stream().map(a -> ApplicationDto.from(a, chatRoomIdOf(a))).toList();
    }

    @Transactional(readOnly = true)
    public List<ApplicationDto> incomingApplications(Long ownerId) {
        return applicationRepository.findByListingOwnerIdOrderByCreatedAtDesc(ownerId)
                .stream().map(a -> ApplicationDto.from(a, chatRoomIdOf(a))).toList();
    }

    /** Accepting an application creates the chat room between the two parties. */
    @Transactional
    public ApplicationDto accept(Long applicationId, Long ownerId) {
        ListingApplication application = applicationRepository
                .findByIdAndListingOwnerId(applicationId, ownerId)
                .orElseThrow(() -> new ForbiddenException(
                        "Sadece kendi ilanınıza gelen başvuruları yanıtlayabilirsiniz."));

        if (application.getStatus() != ApplicationStatus.BEKLEMEDE) {
            throw new BadRequestException("Bu başvuru zaten yanıtlanmış.");
        }

        application.setStatus(ApplicationStatus.KABUL_EDILDI);
        applicationRepository.save(application);

        ChatRoom room = chatRoomRepository.findByApplicationId(applicationId)
                .orElseGet(() -> chatRoomRepository.save(
                        ChatRoom.builder().application(application).build()));

        return ApplicationDto.from(application, room.getId());
    }

    @Transactional
    public ApplicationDto reject(Long applicationId, Long ownerId) {
        ListingApplication application = applicationRepository
                .findByIdAndListingOwnerId(applicationId, ownerId)
                .orElseThrow(() -> new ForbiddenException(
                        "Sadece kendi ilanınıza gelen başvuruları yanıtlayabilirsiniz."));

        if (application.getStatus() != ApplicationStatus.BEKLEMEDE) {
            throw new BadRequestException("Bu başvuru zaten yanıtlanmış.");
        }
        application.setStatus(ApplicationStatus.REDDEDILDI);
        return ApplicationDto.from(applicationRepository.save(application), null);
    }

    private Long chatRoomIdOf(ListingApplication a) {
        return chatRoomRepository.findByApplicationId(a.getId())
                .map(ChatRoom::getId).orElse(null);
    }
}
