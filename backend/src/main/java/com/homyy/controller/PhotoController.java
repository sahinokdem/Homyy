package com.homyy.controller;

import com.homyy.exception.BadRequestException;
import com.homyy.service.storage.StorageService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;

/**
 * Shared photo upload endpoint. All three listing categories
 * (EV_ODA, EV_ARKADASI, ESYA) reuse this exact same endpoint:
 * upload first, then send the returned URLs with the listing payload.
 */
@RestController
@RequestMapping("/api/photos")
public class PhotoController {

    private static final int MAX_FILES_PER_REQUEST = 10;

    private final StorageService storageService;

    public PhotoController(StorageService storageService) {
        this.storageService = storageService;
    }

    @PostMapping("/upload")
    public ResponseEntity<Map<String, List<String>>> upload(
            @RequestParam("files") List<MultipartFile> files) {

        if (files == null || files.isEmpty()) {
            throw new BadRequestException("Yüklenecek fotoğraf seçilmedi.");
        }
        if (files.size() > MAX_FILES_PER_REQUEST) {
            throw new BadRequestException("Tek seferde en fazla 10 fotoğraf yükleyebilirsiniz.");
        }

        List<String> urls = new ArrayList<>();
        try {
            for (MultipartFile file : files) {
                urls.add(storageService.store(file));
            }
        } catch (RuntimeException e) {
            urls.forEach(storageService::delete); // rollback already-stored files
            throw e;
        }
        return ResponseEntity.ok(Map.of("urls", urls));
    }
}
