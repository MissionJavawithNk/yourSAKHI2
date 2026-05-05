package com.yoursakhi.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

import java.time.LocalDate;

@Entity
@Table(name = "cycle_logs")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class CycleLog {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    private LocalDate startDate;
    private LocalDate endDate;
    
    private String phase; // Menstrual, Follicular, Ovulatory, Luteal
    
    private String notes;
}
