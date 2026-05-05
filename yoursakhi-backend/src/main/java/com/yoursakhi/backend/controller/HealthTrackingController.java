package com.yoursakhi.backend.controller;

import com.yoursakhi.backend.model.CycleLog;
import com.yoursakhi.backend.model.DailyLog;
import com.yoursakhi.backend.model.User;
import com.yoursakhi.backend.repository.UserRepository;
import com.yoursakhi.backend.service.HealthTrackingService;
import com.yoursakhi.backend.service.InsightService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import org.springframework.security.core.context.SecurityContextHolder;
import java.util.List;

@RestController
@RequestMapping("/api/health")
@RequiredArgsConstructor
public class HealthTrackingController {

    private final HealthTrackingService healthTrackingService;
    private final InsightService insightService;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email).orElse(null);
    }

    @GetMapping("/tip")
    public ResponseEntity<String> getDailyTip() {
        User user = getCurrentUser();
        if (user == null) return ResponseEntity.badRequest().build();
        return ResponseEntity.ok(insightService.getDailyTip(user));
    }

    @PostMapping("/cycle")
    public ResponseEntity<CycleLog> logCycle(@RequestBody CycleLog log) {
        User user = getCurrentUser();
        if (user == null) return ResponseEntity.badRequest().build();
        log.setUser(user);
        return ResponseEntity.ok(healthTrackingService.saveCycleLog(log));
    }

    @GetMapping("/cycles")
    public ResponseEntity<List<CycleLog>> getCycles() {
        User user = getCurrentUser();
        if (user == null) return ResponseEntity.badRequest().build();
        return ResponseEntity.ok(healthTrackingService.getUserCycles(user));
    }

    @PostMapping("/daily")
    public ResponseEntity<DailyLog> logDaily(@RequestBody DailyLog log) {
        User user = getCurrentUser();
        if (user == null) return ResponseEntity.badRequest().build();
        log.setUser(user);
        return ResponseEntity.ok(healthTrackingService.saveDailyLog(log));
    }

    @GetMapping("/daily-logs")
    public ResponseEntity<List<DailyLog>> getDailyLogs() {
        User user = getCurrentUser();
        if (user == null) return ResponseEntity.badRequest().build();
        return ResponseEntity.ok(healthTrackingService.getUserDailyLogs(user));
    }
}
