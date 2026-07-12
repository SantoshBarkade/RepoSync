package com.reposync.repository;

import com.reposync.model.SyncQueueItem;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface SyncQueueRepository extends JpaRepository<SyncQueueItem, Long> {
    List<SyncQueueItem> findByStatus(String status);
}
