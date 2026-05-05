package com.yoursakhi.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "daily_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class DailyLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private LocalDate logDate;

    private String mood; // happy, neutral, sad, etc.
    
    @ElementCollection
    @CollectionTable(name = "daily_symptoms", joinColumns = @JoinColumn(name = "log_id"))
    @Column(name = "symptom")
    private List<String> symptoms;

    private String intensity; // mild, moderate, severe
    
    @Column(length = 1000)
    private String notes;

    private Integer waterIntake; // in ml
    private Double sleepHours;
    private Boolean exercise;
}
