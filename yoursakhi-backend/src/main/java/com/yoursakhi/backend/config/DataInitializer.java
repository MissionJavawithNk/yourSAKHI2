package com.yoursakhi.backend.config;

import com.yoursakhi.backend.model.User;
import com.yoursakhi.backend.repository.ArticleRepository;
import com.yoursakhi.backend.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.context.annotation.Bean;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import com.yoursakhi.backend.model.Article;

@Configuration
@RequiredArgsConstructor
public class DataInitializer {

    private final UserRepository userRepository;
    private final ArticleRepository articleRepository;

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public CommandLineRunner initData(PasswordEncoder passwordEncoder) {
        return args -> {
            if (userRepository.count() == 0) {
                User defaultUser = new User();
                defaultUser.setEmail("naina@example.com");
                defaultUser.setPassword(passwordEncoder.encode("password123"));
                defaultUser.setFirstName("Naina");
                defaultUser.setHealthMode("periods");
                userRepository.save(defaultUser);
                System.out.println("Default user created: naina@example.com / password123");
            }

            if (articleRepository.count() == 0) {
                seedArticles();
            }
        };
    }

    private void seedArticles() {
        articleRepository.save(new Article(null, "Understanding Your Cycle", "Basics", "3 min", "Periods", "water-outline", "#F5E0F0", "Content about your cycle..."));
        articleRepository.save(new Article(null, "Why Cramps Happen", "Health", "4 min", "Periods", "flask-outline", "#FFE8E8", "Content about cramps..."));
        articleRepository.save(new Article(null, "What Is Menopause?", "Basics", "4 min", "Menopause", "leaf-outline", "#FFF0E0", "Content about menopause..."));
        articleRepository.save(new Article(null, "Diet Tips for PCOD", "Nutrition", "3 min", "PCOD", "restaurant-outline", "#E8FFE8", "Content about PCOD diet..."));
        System.out.println("Articles seeded successfully!");
    }
}
