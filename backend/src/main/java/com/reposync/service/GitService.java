package com.reposync.service;

import com.reposync.config.ReposyncProperties;
import org.eclipse.jgit.api.Git;
import org.eclipse.jgit.api.errors.GitAPIException;
import org.eclipse.jgit.revwalk.RevCommit;
import org.eclipse.jgit.transport.URIish;
import org.eclipse.jgit.transport.UsernamePasswordCredentialsProvider;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

import java.io.File;
import java.io.IOException;
import java.net.URISyntaxException;

@Service
public class GitService {

    private static final Logger log = LoggerFactory.getLogger(GitService.class);

    private final ReposyncProperties props;

    private Git git;

    public GitService(ReposyncProperties props) {
        this.props = props;
    }

    public synchronized void ensureRepoInitialized() throws IOException, GitAPIException {

        File repoDir = new File(props.getRepository().getLocalPath());
        File gitDir = new File(repoDir, ".git");

        if (!repoDir.exists()) {
            boolean created = repoDir.mkdirs();
            if (!created) {
                throw new IOException("Unable to create repository directory: " + repoDir.getAbsolutePath());
            }
        }

        if (!gitDir.exists()) {

            log.info("Initializing local Git repository...");

            git = Git.init()
                    .setDirectory(repoDir)
                    .call();

            try {

                git.remoteAdd()
                        .setName("origin")
                        .setUri(new URIish(props.getRepository().getRemoteUrl()))
                        .call();

                log.info("Remote origin added successfully.");

            } catch (URISyntaxException e) {
                throw new IllegalArgumentException(
                        "Invalid Git repository URL: " +
                                props.getRepository().getRemoteUrl(),
                        e
                );
            }

        } else {

            git = Git.open(repoDir);

        }
    }

    public synchronized String commitAndPush(String filePath,
                                             String commitMessage)
            throws IOException, GitAPIException {

        ensureRepoInitialized();

        git.add()
                .addFilepattern(".")
                .call();

        RevCommit commit = git.commit()
                .setMessage(commitMessage)
                .call();

        log.info("Created commit {}", commit.getId().getName());

        if (props.getSync().isAutoPush()) {

            String token = props.getGithub().getToken();

            if (token == null || token.isBlank()) {
                throw new IllegalStateException(
                        "GitHub token is not configured."
                );
            }

            git.push()
                    .setRemote("origin")
                    .setCredentialsProvider(
                            new UsernamePasswordCredentialsProvider(
                                    token,
                                    ""
                            )
                    )
                    .call();

            log.info("Repository pushed successfully.");
        }

        return commit.getId().getName();
    }
}