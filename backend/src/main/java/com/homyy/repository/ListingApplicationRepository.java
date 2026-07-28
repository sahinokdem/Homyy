package com.homyy.repository;

import com.homyy.model.ListingApplication;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ListingApplicationRepository extends JpaRepository<ListingApplication, Long> {

    boolean existsByListingIdAndApplicantId(Long listingId, Long applicantId);

    List<ListingApplication> findByApplicantIdOrderByCreatedAtDesc(Long applicantId);

    List<ListingApplication> findByListingOwnerIdOrderByCreatedAtDesc(Long ownerId);

    Optional<ListingApplication> findByIdAndListingOwnerId(Long id, Long ownerId);
}
