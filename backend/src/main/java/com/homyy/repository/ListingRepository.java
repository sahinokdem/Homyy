package com.homyy.repository;

import com.homyy.model.Listing;
import com.homyy.model.ListingType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface ListingRepository extends JpaRepository<Listing, Long> {

    Page<Listing> findByActiveTrueOrderByCreatedAtDesc(Pageable pageable);

    Page<Listing> findByActiveTrueAndTypeOrderByCreatedAtDesc(ListingType type, Pageable pageable);

    List<Listing> findByOwnerIdAndActiveTrueOrderByCreatedAtDesc(Long ownerId);

    @Query("""
           SELECT l FROM Listing l
           WHERE l.active = true
             AND (LOWER(l.title) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(l.city) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(l.district) LIKE LOWER(CONCAT('%', :q, '%')))
           ORDER BY l.createdAt DESC
           """)
    Page<Listing> searchByText(@Param("q") String q, Pageable pageable);

    @Query("""
           SELECT l FROM Listing l
           WHERE l.active = true
             AND l.type = :type
             AND (LOWER(l.title) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(l.city) LIKE LOWER(CONCAT('%', :q, '%'))
               OR LOWER(l.district) LIKE LOWER(CONCAT('%', :q, '%')))
           ORDER BY l.createdAt DESC
           """)
    Page<Listing> searchByTextAndType(@Param("type") ListingType type,
                                      @Param("q") String q, Pageable pageable);
}
