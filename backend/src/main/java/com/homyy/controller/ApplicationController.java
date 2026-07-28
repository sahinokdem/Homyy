package com.homyy.controller;

import com.homyy.dto.ApplicationDtos.*;
import com.homyy.security.UserPrincipal;
import com.homyy.service.ApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
public class ApplicationController {

    private final ApplicationService applicationService;

    public ApplicationController(ApplicationService applicationService) {
        this.applicationService = applicationService;
    }

    @PostMapping("/listing/{listingId}")
    public ResponseEntity<ApplicationDto> apply(
            @PathVariable Long listingId,
            @Valid @RequestBody(required = false) ApplyRequest request,
            @AuthenticationPrincipal UserPrincipal principal) {
        ApplyRequest safeRequest = request != null ? request : new ApplyRequest(null);
        ApplicationDto dto = applicationService.apply(listingId, safeRequest, principal.getUser());
        return ResponseEntity.status(HttpStatus.CREATED).body(dto);
    }

    /** Applications I sent. */
    @GetMapping("/sent")
    public ResponseEntity<List<ApplicationDto>> sent(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(applicationService.myApplications(principal.getId()));
    }

    /** Applications received on my listings. */
    @GetMapping("/received")
    public ResponseEntity<List<ApplicationDto>> received(
            @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(applicationService.incomingApplications(principal.getId()));
    }

    @PatchMapping("/{id}/accept")
    public ResponseEntity<ApplicationDto> accept(@PathVariable Long id,
                                                 @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(applicationService.accept(id, principal.getId()));
    }

    @PatchMapping("/{id}/reject")
    public ResponseEntity<ApplicationDto> reject(@PathVariable Long id,
                                                 @AuthenticationPrincipal UserPrincipal principal) {
        return ResponseEntity.ok(applicationService.reject(id, principal.getId()));
    }
}
