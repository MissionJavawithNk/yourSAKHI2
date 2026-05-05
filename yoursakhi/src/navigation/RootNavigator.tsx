import React, { useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { SplashScreen } from '../screens/SplashScreen';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { HealthModeScreen } from '../screens/HealthModeScreen';
import { PrivacySetupScreen } from '../screens/PrivacySetupScreen';
import { LoginScreen } from '../screens/LoginScreen';
import { SignupScreen } from '../screens/SignupScreen';
import { MainNavigator } from './MainNavigator';

type AppState =
  | 'splash'
  | 'onboarding'
  | 'login'
  | 'signup'
  | 'healthMode'
  | 'privacy'
  | 'main';

type HealthMode = 'periods' | 'pcod' | 'menopause';

export const RootNavigator: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('splash');
  const [healthMode, setHealthMode] = useState<HealthMode>('periods');

  const handleHealthMode = (mode: HealthMode) => {
    setHealthMode(mode);
    setAppState('privacy');
  };

  if (appState === 'splash') {
    return <SplashScreen onFinish={() => setAppState('onboarding')} />;
  }

  if (appState === 'onboarding') {
    return <OnboardingScreen onComplete={() => setAppState('login')} />;
  }

  if (appState === 'login') {
    return (
      <LoginScreen 
        onLogin={() => setAppState('healthMode')} 
        onGoToSignup={() => setAppState('signup')} 
      />
    );
  }

  if (appState === 'signup') {
    return (
      <SignupScreen 
        onSignup={() => setAppState('healthMode')} 
        onGoToLogin={() => setAppState('login')} 
      />
    );
  }

  if (appState === 'healthMode') {
    return <HealthModeScreen onContinue={handleHealthMode} />;
  }

  if (appState === 'privacy') {
    return (
      <PrivacySetupScreen
        onSecure={() => setAppState('main')}
        onSkip={() => setAppState('main')}
      />
    );
  }

  return (
    <NavigationContainer>
      <MainNavigator healthMode={healthMode} />
    </NavigationContainer>
  );
};
