package com.yoursakhi.backend.repository;

import com.yoursakhi.backend.model.Article;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ArticleRepository extends JpaRepository<Article, Long> {
    List<Article> findByTopic(String topic);
}
