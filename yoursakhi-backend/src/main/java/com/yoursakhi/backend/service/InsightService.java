package com.yoursakhi.backend.service;

import com.yoursakhi.backend.model.CycleLog;
import com.yoursakhi.backend.model.DailyLog;
import com.yoursakhi.backend.model.User;
import com.yoursakhi.backend.repository.CycleLogRepository;
import com.yoursakhi.backend.repository.DailyLogRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class InsightService {

    private final DailyLogRepository dailyLogRepository;
    private final CycleLogRepository cycleLogRepository;

    public String getDailyTip(User user) {
        LocalDate today = LocalDate.now();
        Optional<DailyLog> todayLog = dailyLogRepository.findByUserAndLogDate(user, today);
        
        // 1. Check for severe symptoms today
        if (todayLog.isPresent() && "severe".equalsIgnoreCase(todayLog.get().getIntensity())) {
            return "We noticed you're feeling a bit low today. Try a warm heating pad and some ginger tea to ease the discomfort. 🍵";
        }

        // 2. Check current cycle phase
        List<CycleLog> cycles = cycleLogRepository.findByUser(user);
        if (!cycles.isEmpty()) {
            CycleLog latestCycle = cycles.stream()
                    .max(Comparator.comparing(CycleLog::getStartDate))
                    .get();
            
            String phase = latestCycle.getPhase();
            if ("Menstrual".equalsIgnoreCase(phase)) {
                return "You're in your menstrual phase. Focus on iron-rich foods like spinach and legumes to keep your energy up! 🥗";
            } else if ("Luteal".equalsIgnoreCase(phase)) {
                return "The luteal phase can bring mood swings. Try some gentle yoga or a short walk to boost your serotonin. 🧘‍♀️";
            }
        }

        // 3. Default tip
        return "Stay hydrated and remember to listen to your body today. You're doing great! ✨";
    }
}
