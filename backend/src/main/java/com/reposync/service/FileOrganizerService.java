package com.reposync.service;

import com.reposync.config.ReposyncProperties;
import com.reposync.model.Submission;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.Map;

@Service
public class FileOrganizerService {

    @Autowired
    private ReposyncProperties props;

    private static final Map<String, String> EXTENSIONS = Map.of(
        "java", "java", "python", "py", "cpp", "cpp", "c", "c",
        "javascript", "js", "typescript", "ts", "csharp", "cs", "go", "go"
    );

    public String saveSolutionFile(Submission submission) throws IOException {
        String ext = EXTENSIONS.getOrDefault(submission.getLanguage().toLowerCase(), "txt");
        Path platformDir = Paths.get(props.getRepository().getLocalPath(), submission.getPlatformCode());
        Files.createDirectories(platformDir);

        String safeSlug = submission.getProblemSlug().replaceAll("[^a-zA-Z0-9-_]", "-");
        Path filePath = platformDir.resolve(safeSlug + "." + ext);

        Files.writeString(filePath, submission.getSourceCode());
        return filePath.toString();
    }
}
