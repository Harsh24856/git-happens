import React from 'react';
import AppNavigator from './app/navigation/AppNavigator';
import { TailwindProvider } from 'nativewind';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';

const App = () => {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <TailwindProvider>
          <AppNavigator />
        </TailwindProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
};

export default App;