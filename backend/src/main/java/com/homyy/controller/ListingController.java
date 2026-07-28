package com.homyy.controller;

import com.homyy.dto.ListingDtos.*;
import com.homyy.model.ListingType;
import com.homyy.security.UserPrincipal;
import com.homyy.service.ListingService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/listings")
public class ListingController {

    private final ListingService listingService;

    public ListingController(ListingService listingService) {
        this.listingService = listingService;
    }

    /** Public feed with optional type filter and text search. */
    @GetMapping
    public ResponseEntity<Page<ListingCardDto>> search(
            @RequestParam(required = false) ListingType type,
            @RequestParam(required = false) String q,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "12") int size) {
        return ResponseEntity.ok(listingService.search(type, q, page, size));
    }

    /** Detail view — also increments the daily view counter. */
    @GetMapping("/{id}")
    public ResponseEntity<ListingDetailDto> detail(@PathVariable Long id) {
        return ResponseEntity.ok(listingService.getDetailAndCountView(id));
    }

    /** Any authenticated user (student or landlord) can post a listing. */
    @PostMapping
    public ResponseEntity<ListingCardDto> create(
            @Valid @RequestBody ListingRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        ListingCardDto created = listingService.create(request, principal.getUser());
        return ResponseEntity.status(HttpStatus.CREATED).body(created);
    }

    @GetMapping("/mine")
    public ResponseEntity<List<ListingCardDto>> mine(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(listingService.findByOwner(principal.getId()));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deactivate(@PathVariable Long id,
                                           @AuthenticationPrincipal UserPrincipal principal) {
        listingService.deactivate(id, principal.getId());
        return ResponseEntity.noContent().build();
    }
}
