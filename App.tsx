/**
 * Sample React Native App
 * https://github.com/facebook/react-native
 *
 * @format
 */
import React from 'react';
import AppNavigation from './src/navigations/AppNavigation';
import Toast from 'react-native-toast-message';
import { ms } from './src/utils/metric';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { toastConfig } from './src/utils/toastConfig';
export const App = () => {
  return (
    <SafeAreaProvider>
      <AppNavigation />
      <Toast config={toastConfig} position="top" topOffset={ms(60)} />
    </SafeAreaProvider>
  );
};

export default App;
