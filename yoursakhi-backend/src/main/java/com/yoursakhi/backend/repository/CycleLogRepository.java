package com.yoursakhi.backend.repository;

import com.yoursakhi.backend.model.CycleLog;
import com.yoursakhi.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CycleLogRepository extends JpaRepository<CycleLog, Long> {
    List<CycleLog> findByUser(User user);
}
