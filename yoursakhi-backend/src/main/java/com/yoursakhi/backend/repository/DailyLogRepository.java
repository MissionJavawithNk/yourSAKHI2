package com.yoursakhi.backend.repository;

import com.yoursakhi.backend.model.DailyLog;
import com.yoursakhi.backend.model.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface DailyLogRepository extends JpaRepository<DailyLog, Long> {
    List<DailyLog> findByUser(User user);
    Optional<DailyLog> findByUserAndLogDate(User user, LocalDate logDate);
}
