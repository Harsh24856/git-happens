import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

type HomeScreenNavigationProp = StackNavigationProp<RootStackParamList, 'Home'>;

const HomeScreen = () => {
  const navigation = useNavigation<HomeScreenNavigationProp>();

  return (
    <StyledSafeAreaView className="flex-1 bg-gray-50">
      <ScrollView>
        {/* Header Section */}
        <StyledView className="py-12 px-6 items-center bg-green-50">
          <StyledText className="text-4xl font-bold text-gray-900 mb-4 text-center">
            Empowering <StyledText className="text-green-600">Maternal Health</StyledText>
          </StyledText>
          <StyledText className="text-lg text-gray-600 text-center leading-relaxed">
            Your companion for pregnancy tracking, risk assessment, and post-delivery care.
          </StyledText>
        </StyledView>

        {/* Role/Journey Section */}
        <StyledView className="p-6">
          <StyledText className="text-2xl font-bold text-gray-800 mb-2 text-center">Choose Your Journey</StyledText>
          <StyledText className="text-md text-gray-600 text-center mb-6">Select the appropriate form for your stage.</StyledText>

          <StyledView className="space-y-4">
            <StyledTouchableOpacity
              className="bg-green-500 p-6 rounded-2xl shadow-lg"
              onPress={() => navigation.navigate('PrePeg')}
            >
              <StyledText className="text-2xl font-bold text-white mb-2">Pre-Delivery</StyledText>
              <StyledText className="text-white/90 text-base">Assess potential risks for a healthy pregnancy.</StyledText>
            </StyledTouchableOpacity>

            <StyledTouchableOpacity
              className="bg-orange-500 p-6 rounded-2xl shadow-lg"
              onPress={() => navigation.navigate('PostDel')}
            >
              <StyledText className="text-2xl font-bold text-white mb-2">Post-Delivery</StyledText>
              <StyledText className="text-white/90 text-base">Record outcomes for optimal recovery and care.</StyledText>
            </StyledTouchableOpacity>
          </StyledView>
        </StyledView>

        {/* Additional Options Section */}
        <StyledView className="px-6 mt-4 space-y-3">
            <StyledTouchableOpacity
                className="bg-white p-4 rounded-lg shadow-md flex-row items-center"
                onPress={() => navigation.navigate('FieldGuide')}
            >
                <StyledText className="text-2xl mr-4">📋</StyledText>
                <StyledText className="text-lg font-semibold text-gray-800">Field Guide</StyledText>
            </StyledTouchableOpacity>
            <StyledTouchableOpacity
                className="bg-white p-4 rounded-lg shadow-md flex-row items-center"
                onPress={() => navigation.navigate('Feed')}
            >
                <StyledText className="text-2xl mr-4">📰</StyledText>
                <StyledText className="text-lg font-semibold text-gray-800">Health Feed</StyledText>
            </StyledTouchableOpacity>
             <StyledTouchableOpacity
                className="bg-white p-4 rounded-lg shadow-md flex-row items-center"
                onPress={() => navigation.navigate('UserDashboard')}
            >
                <StyledText className="text-2xl mr-4">📊</StyledText>
                <StyledText className="text-lg font-semibold text-gray-800">User Dashboard</StyledText>
            </StyledTouchableOpacity>
            <StyledTouchableOpacity
                className="bg-white p-4 rounded-lg shadow-md flex-row items-center"
                onPress={() => navigation.navigate('SupervisorDashboard')}
            >
                <StyledText className="text-2xl mr-4">👩‍⚕️</StyledText>
                <StyledText className="text-lg font-semibold text-gray-800">Supervisor Dashboard</StyledText>
            </StyledTouchableOpacity>
        </StyledView>
      </ScrollView>
    </StyledSafeAreaView>
  );
};

export default HomeScreen;