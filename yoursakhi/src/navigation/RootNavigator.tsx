import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SplashScreen } from '../screens/SplashScreen';
import { MainNavigator } from './MainNavigator';

type AppState = 'splash' | 'main';
type HealthMode = 'periods' | 'pcod' | 'menopause';

export const RootNavigator: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('splash');
  const [healthMode] = useState<HealthMode>('periods');

  if (appState === 'splash') {
    return <SplashScreen onFinish={() => setAppState('main')} />;
  }

  return (
    <NavigationContainer>
      <MainNavigator healthMode={healthMode} />
    </NavigationContainer>
  );
};

