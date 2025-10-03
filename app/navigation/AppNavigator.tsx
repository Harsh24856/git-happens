import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { RootStackParamList } from './types';

import HomeScreen from '../screens/HomeScreen';
import PrePegScreen from '../screens/PrePegScreen';
import PrePegOpScreen from '../screens/PrePegOpScreen';
import PostDelScreen from '../screens/PostDelScreen';
import PostDeliveryResultScreen from '../screens/PostDeliveryResultScreen';
import FieldGuideScreen from '../screens/FieldGuideScreen';
import FeedScreen from '../screens/FeedScreen';
import UserDashboardScreen from '../screens/UserDashboardScreen';
import SupervisorDashboardScreen from '../screens/SupervisorDashboardScreen';
import GeminiSummaryScreen from '../screens/GeminiSummaryScreen';

const Stack = createStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <NavigationContainer>
      <Stack.Navigator initialRouteName="Home">
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ headerShown: false }}
        />
        <Stack.Screen
          name="PrePeg"
          component={PrePegScreen}
          options={{ title: 'Pre-Delivery Form' }}
        />
        <Stack.Screen
          name="PrePegOp"
          component={PrePegOpScreen}
          options={{ title: 'Pre-Delivery Results' }}
        />
        <Stack.Screen
          name="PostDel"
          component={PostDelScreen}
          options={{ title: 'Post-Delivery Form' }}
        />
        <Stack.Screen
          name="PostDeliveryResult"
          component={PostDeliveryResultScreen}
          options={{ title: 'Post-Delivery Results' }}
        />
        <Stack.Screen
          name="FieldGuide"
          component={FieldGuideScreen}
          options={{ title: 'Field Guide' }}
        />
        <Stack.Screen
          name="Feed"
          component={FeedScreen}
          options={{ title: 'Health Feed' }}
        />
        <Stack.Screen
          name="UserDashboard"
          component={UserDashboardScreen}
          options={{ title: 'User Dashboard' }}
        />
        <Stack.Screen
          name="SupervisorDashboard"
          component={SupervisorDashboardScreen}
          options={{ title: 'Supervisor Dashboard' }}
        />
        <Stack.Screen
          name="GeminiSummary"
          component={GeminiSummaryScreen}
          options={{ title: 'AI Summary' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default AppNavigator;