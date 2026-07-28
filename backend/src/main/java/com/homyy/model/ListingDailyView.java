package com.homyy.model;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

/** Daily view counter: one row per listing per day (resets naturally each day). */
@Entity
@Table(name = "listing_daily_views", uniqueConstraints =
        @UniqueConstraint(columnNames = {"listing_id", "view_date"}))
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class ListingDailyView {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "listing_id")
    private Listing listing;

    @Column(name = "view_date", nullable = false)
    private LocalDate viewDate;

    @Builder.Default
    @Column(nullable = false)
    private long viewCount = 0;
}
