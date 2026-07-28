package com.homyy.dto;

import com.homyy.model.Listing;
import com.homyy.model.ListingPhoto;
import com.homyy.model.ListingType;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public class ListingDtos {

    public record ListingRequest(
            @NotNull(message = "İlan kategorisi zorunludur.")
            ListingType type,

            @NotBlank(message = "Başlık zorunludur.")
            @Size(min = 5, max = 150, message = "Başlık 5-150 karakter arasında olmalıdır.")
            String title,

            @NotBlank(message = "Açıklama zorunludur.")
            @Size(min = 20, max = 4000, message = "Açıklama 20-4000 karakter arasında olmalıdır.")
            String description,

            @NotNull(message = "Fiyat zorunludur.")
            @DecimalMin(value = "0.0", message = "Fiyat negatif olamaz.")
            BigDecimal price,

            @NotBlank(message = "Şehir zorunludur.")
            String city,

            @NotBlank(message = "İlçe zorunludur.")
            String district,

            Integer roomCount,
            Integer sizeSquareMeters,
            Boolean furnished,

            @NotEmpty(message = "En az bir fotoğraf eklemelisiniz.")
            @Size(max = 10, message = "En fazla 10 fotoğraf ekleyebilirsiniz.")
            List<String> photoUrls
    ) {}

    public record OwnerSummary(Long id, String fullName, String role,
                               double averageRating, long reviewCount) {}

    public record ListingCardDto(Long id, ListingType type, String title, BigDecimal price,
                                 String city, String district, String coverPhotoUrl,
                                 List<String> photoUrls, Instant createdAt) {
        public static ListingCardDto from(Listing l) {
            List<String> urls = l.getPhotos().stream().map(ListingPhoto::getUrl).toList();
            return new ListingCardDto(l.getId(), l.getType(), l.getTitle(), l.getPrice(),
                    l.getCity(), l.getDistrict(),
                    urls.isEmpty() ? null : urls.get(0), urls, l.getCreatedAt());
        }
    }

    public record ListingDetailDto(Long id, ListingType type, String title, String description,
                                   BigDecimal price, String city, String district,
                                   Integer roomCount, Integer sizeSquareMeters, Boolean furnished,
                                   List<String> photoUrls, OwnerSummary owner,
                                   long todayViewCount, Instant createdAt) {}
}
