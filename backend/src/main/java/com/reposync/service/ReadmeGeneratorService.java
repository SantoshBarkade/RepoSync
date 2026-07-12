package com.reposync.service;

import com.reposync.config.ReposyncProperties;
import com.reposync.model.Submission;
import com.reposync.repository.SubmissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class ReadmeGeneratorService {

    @Autowired
    private ReposyncProperties props;

    @Autowired
    private SubmissionRepository submissionRepository;

    public void regenerate() throws IOException {
        List<Submission> all = submissionRepository.findAll();

        Map<String, Long> byPlatform = all.stream()
            .collect(Collectors.groupingBy(Submission::getPlatformCode, Collectors.counting()));

        StringBuilder sb = new StringBuilder();
        sb.append("# DSA Solutions\n\n");
        sb.append("Automatically synchronized by RepoSync.\n\n");
        sb.append("## Statistics\n\n");
        sb.append("Total solved: ").append(all.size()).append("\n\n");
        sb.append("| Platform | Count |\n|---|---|\n");
        byPlatform.forEach((k, v) -> sb.append("| ").append(k).append(" | ").append(v).append(" |\n"));

        sb.append("\n## Recent Submissions\n\n");
        all.stream()
           .sorted((a, b) -> b.getCreatedAt().compareTo(a.getCreatedAt()))
           .limit(20)
           .forEach(s -> sb.append("- [").append(s.getProblemTitle()).append("](")
                            .append(s.getPlatformCode()).append("/")
                            .append(s.getProblemSlug()).append(") - ")
                            .append(s.getPlatformCode()).append("\n"));

        Path readmePath = Paths.get(props.getRepository().getLocalPath(), "README.md");
        Files.writeString(readmePath, sb.toString());
    }
}
