package com.homyy.dto;

import com.homyy.model.Review;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.Instant;
import java.util.List;

public class ReviewDtos {

    public record ReviewRequest(
            @NotNull(message = "Puan zorunludur.")
            @Min(value = 1, message = "Puan en az 1 olmalıdır.")
            @Max(value = 5, message = "Puan en fazla 5 olabilir.")
            Integer rating,

            @Size(max = 1000, message = "Yorum en fazla 1000 karakter olabilir.")
            String comment
    ) {}

    public record ReviewDto(Long id, Long reviewerId, String reviewerName,
                            int rating, String comment, Instant createdAt) {
        public static ReviewDto from(Review r) {
            return new ReviewDto(r.getId(), r.getReviewer().getId(),
                    r.getReviewer().getFullName(), r.getRating(),
                    r.getComment(), r.getCreatedAt());
        }
    }

    public record LandlordProfileDto(Long id, String fullName, String bio, String role,
                                     double averageRating, long reviewCount,
                                     List<ListingDtos.ListingCardDto> activeListings,
                                     List<ReviewDto> reviews) {}
}
