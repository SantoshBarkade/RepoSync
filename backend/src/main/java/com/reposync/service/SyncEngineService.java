package com.reposync.service;

import com.reposync.config.ReposyncProperties;
import com.reposync.model.Submission;
import com.reposync.model.SyncQueueItem;
import com.reposync.repository.SubmissionRepository;
import com.reposync.repository.SyncQueueRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.scheduling.annotation.Async;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class SyncEngineService {

    @Autowired private SubmissionRepository submissionRepository;
    @Autowired private SyncQueueRepository syncQueueRepository;
    @Autowired private FileOrganizerService fileOrganizerService;
    @Autowired private GitService gitService;
    @Autowired private ReadmeGeneratorService readmeGeneratorService;
    @Autowired private LoggingService loggingService;
    @Autowired private ReposyncProperties props;

    public Submission enqueueSubmission(Submission submission) {
        Optional<Submission> existing = submissionRepository
            .findByPlatformCodeAndProblemSlugAndLanguage(
                submission.getPlatformCode(), submission.getProblemSlug(), submission.getLanguage());

        if (existing.isPresent()) {
            Submission e = existing.get();
            e.setSourceCode(submission.getSourceCode());
            e.setStatus("PENDING");
            submissionRepository.save(e);
            submission = e;
        } else {
            submission.setStatus("PENDING");
            submission = submissionRepository.save(submission);
        }

        SyncQueueItem item = new SyncQueueItem();
        item.setSubmissionId(submission.getId());
        item.setStatus("QUEUED");
        item.setNextAttemptAt(LocalDateTime.now());
        syncQueueRepository.save(item);

        loggingService.log(submission.getId(), "INFO", "QUEUE", "Submission queued for sync");
        return submission;
    }

    @Scheduled(fixedDelay = 5000)
    public void processQueue() {
        List<SyncQueueItem> items = syncQueueRepository.findByStatus("QUEUED");
        for (SyncQueueItem item : items) {
            if (item.getNextAttemptAt() != null && item.getNextAttemptAt().isAfter(LocalDateTime.now())) {
                continue;
            }
            processItem(item);
        }
    }

    @Async
    public void processItem(SyncQueueItem item) {
        Submission submission = submissionRepository.findById(item.getSubmissionId()).orElse(null);
        if (submission == null) return;

        try {
            item.setStatus("PROCESSING");
            syncQueueRepository.save(item);

            String filePath = fileOrganizerService.saveSolutionFile(submission);
            submission.setFilePath(filePath);

            String commitMessage = "Add solution: " + submission.getProblemTitle()
                + " (" + submission.getPlatformCode() + ")";

            readmeGeneratorService.regenerate();

            String commitHash = gitService.commitAndPush(filePath, commitMessage);
            submission.setCommitHash(commitHash);
            submission.setStatus("SYNCED");
            submission.setSyncedAt(LocalDateTime.now());
            submissionRepository.save(submission);

            item.setStatus("COMPLETED");
            syncQueueRepository.save(item);

            loggingService.log(submission.getId(), "INFO", "GIT", "Synced successfully: " + commitHash);

        } catch (Exception ex) {
            item.setAttempts(item.getAttempts() + 1);
            item.setLastError(ex.getMessage());

            if (item.getAttempts() >= props.getSync().getRetryMaxAttempts()) {
                item.setStatus("FAILED");
                submission.setStatus("FAILED");
                submission.setErrorMessage(ex.getMessage());
                submissionRepository.save(submission);
            } else {
                item.setStatus("QUEUED");
                item.setNextAttemptAt(LocalDateTime.now()
                    .plusSeconds(props.getSync().getRetryBackoffSeconds() * item.getAttempts()));
            }
            syncQueueRepository.save(item);
            loggingService.log(submission.getId(), "ERROR", "SYNC_ENGINE", ex.getMessage());
        }
    }
}
