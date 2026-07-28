package com.homyy.service.storage;

import org.springframework.web.multipart.MultipartFile;

/**
 * Storage strategy interface.
 *
 * Current implementation: {@link LocalStorageService} (saves to disk).
 * To move to S3 later, add an S3StorageService implementing this interface,
 * annotate it as the active bean (e.g. via @Profile or a config property),
 * and nothing else in the codebase changes.
 */
public interface StorageService {

    /**
     * Stores the file and returns its publicly reachable URL path
     * (e.g. "/uploads/9f2c...jpg" for local, or a full https URL for S3).
     */
    String store(MultipartFile file);

    /** Deletes a previously stored file by its URL. Missing files are ignored. */
    void delete(String url);
}
