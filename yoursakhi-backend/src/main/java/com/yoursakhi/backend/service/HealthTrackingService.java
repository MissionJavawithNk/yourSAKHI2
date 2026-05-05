package com.yoursakhi.backend.service;

import com.yoursakhi.backend.model.CycleLog;
import com.yoursakhi.backend.model.DailyLog;
import com.yoursakhi.backend.model.User;
import com.yoursakhi.backend.repository.CycleLogRepository;
import com.yoursakhi.backend.repository.DailyLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class HealthTrackingService {

    private final CycleLogRepository cycleLogRepository;
    private final DailyLogRepository dailyLogRepository;

    public CycleLog saveCycleLog(CycleLog log) {
        return cycleLogRepository.save(log);
    }

    public List<CycleLog> getUserCycles(User user) {
        return cycleLogRepository.findByUser(user);
    }

    public DailyLog saveDailyLog(DailyLog log) {
        // Check if a log already exists for this date and user
        return dailyLogRepository.findByUserAndLogDate(log.getUser(), log.getLogDate())
                .map(existingLog -> {
                    existingLog.setMood(log.getMood());
                    existingLog.setSymptoms(log.getSymptoms());
                    existingLog.setIntensity(log.getIntensity());
                    existingLog.setNotes(log.getNotes());
                    return dailyLogRepository.save(existingLog);
                })
                .orElseGet(() -> dailyLogRepository.save(log));
    }

    public List<DailyLog> getUserDailyLogs(User user) {
        return dailyLogRepository.findByUser(user);
    }
}
