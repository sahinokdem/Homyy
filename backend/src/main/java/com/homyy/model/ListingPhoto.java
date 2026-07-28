package com.homyy.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "listing_photos")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ListingPhoto {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false, length = 1000)
    private String url;

    @Builder.Default
    @Column(nullable = false)
    private int sortOrder = 0;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "listing_id")
    private Listing listing;
}
