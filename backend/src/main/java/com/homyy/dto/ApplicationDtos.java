package com.homyy.dto;

import com.homyy.model.ApplicationStatus;
import com.homyy.model.ListingApplication;
import jakarta.validation.constraints.Size;

import java.time.Instant;

public class ApplicationDtos {

    public record ApplyRequest(
            @Size(max = 1000, message = "Mesaj en fazla 1000 karakter olabilir.")
            String message
    ) {}

    public record ApplicationDto(Long id, Long listingId, String listingTitle,
                                 Long applicantId, String applicantName,
                                 Long ownerId, String ownerName,
                                 String message, ApplicationStatus status,
                                 Long chatRoomId, Instant createdAt) {
        public static ApplicationDto from(ListingApplication a, Long chatRoomId) {
            return new ApplicationDto(
                    a.getId(),
                    a.getListing().getId(), a.getListing().getTitle(),
                    a.getApplicant().getId(), a.getApplicant().getFullName(),
                    a.getListing().getOwner().getId(), a.getListing().getOwner().getFullName(),
                    a.getMessage(), a.getStatus(), chatRoomId, a.getCreatedAt());
        }
    }
}
