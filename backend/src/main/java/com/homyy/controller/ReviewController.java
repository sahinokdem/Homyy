package com.homyy.controller;

import com.homyy.dto.ReviewDtos.*;
import com.homyy.security.UserPrincipal;
import com.homyy.service.ReviewService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api")
public class ReviewController {

    private final ReviewService reviewService;

    public ReviewController(ReviewService reviewService) {
        this.reviewService = reviewService;
    }

    /** Public landlord (or user) profile with aggregate rating, reviews and listings. */
    @GetMapping("/users/{userId}/profile")
    public ResponseEntity<LandlordProfileDto> profile(@PathVariable Long userId) {
        return ResponseEntity.ok(reviewService.landlordProfile(userId));
    }

    /** Students rate a landlord (1-5 stars, Airbnb-style). */
    @PostMapping("/reviews/landlord/{landlordId}")
    public ResponseEntity<ReviewDto> create(
            @PathVariable Long landlordId,
            @Valid @RequestBody ReviewRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        ReviewDto dto = reviewService.create(landlordId, request, principal.getUser());
        return ResponseEntity.status(HttpStatus.CREATED).body(dto);
    }
}
