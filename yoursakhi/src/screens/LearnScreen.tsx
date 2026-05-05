import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ArticleCard } from '../components/learn/ArticleCard';
import { colors, spacing, typography, radius } from '../theme';
import { BASE_URL } from '../services/api';

type Topic = 'Periods' | 'Menopause' | 'PCOD';

const TOPICS: Topic[] = ['Periods', 'Menopause', 'PCOD'];

export const LearnScreen: React.FC<{ navigation: any }> = ({ navigation }) => {
  const [activeTopic, setActiveTopic] = useState<Topic>('Periods');
  const [articles, setArticles] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchArticles = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${BASE_URL}/articles/topic/${activeTopic}`);
        const data = await response.json();
        setArticles(data);
      } catch (error) {
        console.error('Failed to fetch articles:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchArticles();
  }, [activeTopic]);

  const handleArticlePress = (article: any) => {
    navigation.navigate('ArticleDetail', { article });
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor={colors.background} />
      <ScrollView
        contentContainerStyle={styles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={styles.title}>Learn & Understand 📚</Text>
        <Text style={styles.subtitle}>Simple answers for your health</Text>

        {/* Topic tabs */}
        <View style={styles.tabRow}>
          {TOPICS.map((topic) => (
            <TouchableOpacity
              key={topic}
              onPress={() => setActiveTopic(topic)}
              style={[
                styles.tab,
                activeTopic === topic && styles.activeTab,
              ]}
            >
              <Text
                style={[
                  styles.tabText,
                  activeTopic === topic && styles.activeTabText,
                ]}
              >
                {topic}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        {/* Basics and Body section */}
        <Text style={styles.sectionLabel}>Basics and Body</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
          {articles.length > 0 ? (
            articles.map((article) => (
              <ArticleCard
                key={article.id}
                title={article.title}
                category={article.category}
                readTime={article.readTime}
                icon={article.icon}
                backgroundColor={article.backgroundColor}
                onPress={() => handleArticlePress(article)}
              />
            ))
          ) : (
            <Text style={[styles.tabText, { marginLeft: spacing.xl, marginTop: spacing.md }]}>
              {loading ? 'Loading helpful articles...' : 'No articles found for this topic.'}
            </Text>
          )}
        </ScrollView>

        {/* Self-Care section */}
        <Text style={[styles.sectionLabel, { marginTop: spacing.xl }]}>Self-Care</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={styles.hScroll}>
          {[
            { title: 'Yoga Poses for Period Pain', category: 'Movement', readTime: '5 min', emoji: '🧘‍♀️', bg: '#F5E0F0' },
            { title: 'Breathing Techniques to Ease Cramps', category: 'Wellness', readTime: '3 min', emoji: '🌬️', bg: '#E0F0FF' },
            { title: 'Stretching Use Routines', category: 'Fitness', readTime: '4 min', emoji: '🤸‍♀️', bg: '#F0FFE8' },
          ].map((article) => (
            <ArticleCard
              key={article.title}
              title={article.title}
              category={article.category}
              readTime={article.readTime}
              emoji={article.emoji}
              backgroundColor={article.bg}
              onPress={() => handleArticlePress(article)}
            />
          ))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: colors.background,
  },
  container: {
    flexGrow: 1,
    paddingTop: spacing.lg,
    paddingBottom: spacing.xl,
  },
  title: {
    ...typography.heading2,
    color: colors.textPrimary,
    marginBottom: spacing.xs,
    paddingHorizontal: spacing.xl,
  },
  subtitle: {
    ...typography.caption,
    color: colors.textSecondary,
    marginBottom: spacing.lg,
    paddingHorizontal: spacing.xl,
  },
  tabRow: {
    flexDirection: 'row',
    gap: spacing.sm,
    paddingHorizontal: spacing.xl,
    marginBottom: spacing.lg,
  },
  tab: {
    paddingHorizontal: spacing.base,
    paddingVertical: spacing.xs + 2,
    borderRadius: radius.pill,
    backgroundColor: 'rgba(201,110,139,0.08)',
    borderWidth: 1.5,
    borderColor: 'rgba(201,110,139,0.15)',
  },
  activeTab: {
    backgroundColor: colors.primary,
    borderColor: colors.primary,
  },
  tabText: {
    ...typography.captionMedium,
    color: colors.textSecondary,
    fontSize: 13,
  },
  activeTabText: {
    color: '#FFFFFF',
  },
  sectionLabel: {
    ...typography.captionMedium,
    color: colors.textSecondary,
    textTransform: 'uppercase',
    letterSpacing: 0.8,
    fontSize: 11,
    marginBottom: spacing.sm,
    paddingHorizontal: spacing.xl,
  },
  hScroll: {
    paddingLeft: spacing.xl,
  },
});
