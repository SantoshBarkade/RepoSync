package com.reposync.service;

import com.reposync.config.ReposyncProperties;
import com.reposync.dto.SubmissionRequest;
import com.reposync.exception.InvalidSecretException;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ValidationService {

    @Autowired
    private ReposyncProperties props;

    public void validate(String secret, SubmissionRequest request) {

        if (secret == null || secret.isBlank()) {
            throw new InvalidSecretException("Missing shared secret");
        }

        if (!secret.equals(props.getExtension().getSharedSecret())) {
            throw new InvalidSecretException("Invalid shared secret");
        }

        if (request.getSourceCode() == null || request.getSourceCode().isBlank()) {
            throw new IllegalArgumentException("Source code must not be empty");
        }

        if (request.getPlatformCode() == null || request.getPlatformCode().isBlank()) {
            throw new IllegalArgumentException("Platform code is required");
        }
    }
}