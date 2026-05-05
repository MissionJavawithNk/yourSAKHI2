import React from 'react';
import { View, StyleSheet, Platform } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { Ionicons } from '@expo/vector-icons';
import { DashboardScreen } from '../screens/DashboardScreen';
import { SymptomsScreen } from '../screens/SymptomsScreen';
import { LearnScreen } from '../screens/LearnScreen';
import { ProfileScreen } from '../screens/ProfileScreen';
import { colors, spacing, typography, radius, shadow } from '../theme';

import { CalendarScreen } from '../screens/CalendarScreen';
import { ArticleDetailScreen } from '../screens/ArticleDetailScreen';
import { createStackNavigator } from '@react-navigation/stack';
import { CareScreen } from '../screens/CareScreen';
import { InsightsScreen } from '../screens/InsightsScreen';

const Tab = createBottomTabNavigator();
const Stack = createStackNavigator();

interface MainNavigatorProps {
  healthMode: 'periods' | 'pcod' | 'menopause';
}

const LearnStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="LearnMain" component={LearnScreen} />
    <Stack.Screen name="ArticleDetail" component={ArticleDetailScreen} />
  </Stack.Navigator>
);

const HomeStack = ({ healthMode }: { healthMode: any }) => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="Dashboard">
      {(props) => <DashboardScreen {...props} healthMode={healthMode} />}
    </Stack.Screen>
    <Stack.Screen name="Profile">
      {(props) => <ProfileScreen {...props} healthMode={healthMode} />}
    </Stack.Screen>
  </Stack.Navigator>
);

const InsightsStack = () => (
  <Stack.Navigator screenOptions={{ headerShown: false }}>
    <Stack.Screen name="InsightsMain" component={InsightsScreen} />
    <Stack.Screen name="Calendar" component={CalendarScreen} />
  </Stack.Navigator>
);

const tabIcons: Record<string, { active: any; inactive: any }> = {
  Home: { active: 'home', inactive: 'home-outline' },
  Track: { active: 'calendar', inactive: 'calendar-outline' },
  Insights: { active: 'stats-chart', inactive: 'stats-chart-outline' },
  Care: { active: 'heart', inactive: 'heart-outline' },
  Learn: { active: 'book', inactive: 'book-outline' },
};

export const MainNavigator: React.FC<MainNavigatorProps> = ({ healthMode }) => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: styles.tabBar,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textLight,
        tabBarLabelStyle: styles.tabLabel,
        tabBarIconStyle: { marginBottom: -4 },
        tabBarIcon: ({ focused, color, size }) => {
          const iconName = focused 
            ? tabIcons[route.name]?.active 
            : tabIcons[route.name]?.inactive;
          
          return (
            <View style={[styles.iconContainer, focused && styles.iconContainerActive]}>
              <Ionicons 
                name={iconName} 
                size={22} 
                color={color} 
              />
            </View>
          );
        },
      })}
    >
      <Tab.Screen name="Home">
        {() => <HomeStack healthMode={healthMode} />}
      </Tab.Screen>
      <Tab.Screen name="Track" component={SymptomsScreen} />
      <Tab.Screen name="Insights" component={InsightsStack} />
      <Tab.Screen name="Care" component={CareScreen} />
      <Tab.Screen name="Learn" component={LearnStack} />
    </Tab.Navigator>
  );
};

const styles = StyleSheet.create({
  tabBar: {
    backgroundColor: '#FFFFFF',
    borderTopWidth: 0,
    height: Platform.OS === 'ios' ? 90 : 72,
    paddingTop: 10,
    paddingBottom: Platform.OS === 'ios' ? 30 : 12,
    ...shadow.md,
    borderTopLeftRadius: radius.xxl,
    borderTopRightRadius: radius.xxl,
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    elevation: 20,
  },
  tabLabel: {
    ...typography.label,
    fontSize: 10,
    fontFamily: 'Poppins_500Medium',
    marginTop: 0,
  },
  iconContainer: {
    width: 44,
    height: 32,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: radius.md,
    marginBottom: 4,
  },
  iconContainerActive: {
    backgroundColor: 'rgba(201,110,139,0.08)',
  },
});


