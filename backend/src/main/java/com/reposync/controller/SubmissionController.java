package com.reposync.controller;

import com.reposync.dto.SubmissionRequest;
import com.reposync.model.Submission;
import com.reposync.repository.SubmissionRepository;
import com.reposync.service.SyncEngineService;
import com.reposync.service.ValidationService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/submissions")
public class SubmissionController {

    @Autowired private ValidationService validationService;
    @Autowired private SyncEngineService syncEngineService;
    @Autowired private SubmissionRepository submissionRepository;

@PostMapping
public ResponseEntity<Submission> receiveSubmission(
        @RequestHeader("X-RepoSync-Secret") String secret,
        @Valid @RequestBody SubmissionRequest request) {

    validationService.validate(secret, request);

        Submission submission = new Submission();
        submission.setPlatformCode(request.getPlatformCode());
        submission.setProblemSlug(request.getProblemSlug());
        submission.setProblemTitle(request.getProblemTitle());
        submission.setDifficulty(request.getDifficulty());
        submission.setLanguage(request.getLanguage());
        submission.setSourceCode(request.getSourceCode());
        submission.setSubmissionUrl(request.getSubmissionUrl());

        Submission saved = syncEngineService.enqueueSubmission(submission);
        return ResponseEntity.ok(saved);
    }

    @GetMapping
    public List<Submission> getAll() {
        return submissionRepository.findAllByOrderByCreatedAtDesc();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Submission> getOne(@PathVariable Long id) {
        return submissionRepository.findById(id)
            .map(ResponseEntity::ok)
            .orElse(ResponseEntity.notFound().build());
    }
}
