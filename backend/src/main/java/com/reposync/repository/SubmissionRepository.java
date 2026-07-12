package com.reposync.repository;

import com.reposync.model.Submission;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SubmissionRepository extends JpaRepository<Submission, Long> {
    Optional<Submission> findByPlatformCodeAndProblemSlugAndLanguage(
        String platformCode, String problemSlug, String language);
    List<Submission> findByStatus(String status);
    List<Submission> findAllByOrderByCreatedAtDesc();
}
