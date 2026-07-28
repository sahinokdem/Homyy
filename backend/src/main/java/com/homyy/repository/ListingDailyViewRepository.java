package com.homyy.repository;

import com.homyy.model.ListingDailyView;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Lock;

import java.time.LocalDate;
import java.util.Optional;

public interface ListingDailyViewRepository extends JpaRepository<ListingDailyView, Long> {

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    Optional<ListingDailyView> findByListingIdAndViewDate(Long listingId, LocalDate viewDate);
}
