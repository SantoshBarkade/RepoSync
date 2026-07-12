package com.reposync.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class LoggingService {

    private static final Logger logger = LoggerFactory.getLogger("RepoSyncSyncLog");

    public void log(Long submissionId, String level, String category, String message) {
        String formatted = String.format("[%s] [%s] submissionId=%s message=%s",
            level, category, submissionId, message);
        if ("ERROR".equals(level)) {
            logger.error(formatted);
        } else {
            logger.info(formatted);
        }
    }
}
