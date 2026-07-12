package com.reposync.controller;

import com.reposync.repository.SubmissionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.Map;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/statistics")
public class StatisticsController {

    @Autowired
    private SubmissionRepository submissionRepository;

    @GetMapping
    public Map<String, Object> getStatistics() {
        var all = submissionRepository.findAll();
        Map<String, Long> byPlatform = all.stream()
            .collect(Collectors.groupingBy(s -> s.getPlatformCode(), Collectors.counting()));
        Map<String, Long> byStatus = all.stream()
            .collect(Collectors.groupingBy(s -> s.getStatus(), Collectors.counting()));

        return Map.of(
            "total", all.size(),
            "byPlatform", byPlatform,
            "byStatus", byStatus
        );
    }
}
