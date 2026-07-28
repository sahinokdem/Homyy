package com.homyy.repository;

import com.homyy.model.ChatRoom;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;
import java.util.Optional;

public interface ChatRoomRepository extends JpaRepository<ChatRoom, Long> {

    Optional<ChatRoom> findByApplicationId(Long applicationId);

    @Query("""
           SELECT r FROM ChatRoom r
           WHERE r.application.applicant.id = :userId
              OR r.application.listing.owner.id = :userId
           ORDER BY r.createdAt DESC
           """)
    List<ChatRoom> findAllForUser(@Param("userId") Long userId);
}
