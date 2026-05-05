package com.yoursakhi.backend.model;

import jakarta.persistence.*;
import lombok.Data;
import lombok.NoArgsConstructor;
import lombok.AllArgsConstructor;

@Entity
@Table(name = "articles")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Article {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String category;
    private String readTime;
    private String topic; // Periods, Menopause, PCOD
    private String icon; // Ionicons name
    private String backgroundColor;
    
    @Column(length = 5000)
    private String content;
}
