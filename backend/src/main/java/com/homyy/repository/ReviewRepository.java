package com.homyy.repository;

import com.homyy.model.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, Long> {

    List<Review> findByLandlordIdOrderByCreatedAtDesc(Long landlordId);

    boolean existsByLandlordIdAndReviewerId(Long landlordId, Long reviewerId);

    @Query("SELECT COALESCE(AVG(r.rating), 0) FROM Review r WHERE r.landlord.id = :landlordId")
    double averageRating(@Param("landlordId") Long landlordId);

    long countByLandlordId(Long landlordId);
}
