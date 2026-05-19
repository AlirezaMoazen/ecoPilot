import { DarkTheme, ThemeProvider } from '@react-navigation/native';
import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';
import 'react-native-reanimated';

import { EcoColors } from '@/constants/theme';
import { EcoProvider } from '@/store/EcoContext';

export const unstable_settings = {
  anchor: '(tabs)',
};

// Custom dark theme matching ecoPilot design
const ecoPilotTheme = {
  ...DarkTheme,
  colors: {
    ...DarkTheme.colors,
    primary: EcoColors.lime,
    background: EcoColors.navyBg,
    card: EcoColors.navyBg,
    text: EcoColors.textPrimary,
    border: 'rgba(74, 144, 217, 0.12)',
    notification: EcoColors.lime,
  },
};

export default function RootLayout() {
  return (
    <EcoProvider>
      <ThemeProvider value={ecoPilotTheme}>
        <Stack>
          <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
          <Stack.Screen name="modal" options={{ presentation: 'modal', title: 'Modal' }} />
        </Stack>
        <StatusBar style="light" />
      </ThemeProvider>
    </EcoProvider>
  );
}
