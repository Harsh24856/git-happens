import React, { useEffect, useState } from 'react';
import { FlatList, View, Text, TouchableOpacity, ActivityIndicator, SafeAreaView } from 'react-native';
import { styled } from 'nativewind';
import { API_BASE_URL } from '../config/config';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

interface UserData {
  id: number;
  name: string;
  age: number;
  medical_bg_mother: string;
  created_at: string;
  surveyed: boolean;
}

const UserDashboardScreen = () => {
  const [data, setData] = useState<UserData[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function fetchData() {
      try {
        const res = await fetch(`${API_BASE_URL}/dashboard/last20`);
        if (!res.ok) {
          throw new Error(`HTTP error ${res.status}`);
        }
        const json = await res.json();
        setData(json.data || []);
      } catch (err: any) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  const markSurveyed = async (id: number) => {
    try {
      const res = await fetch(`${API_BASE_URL}/dashboard/survey/${id}`, {
        method: 'PATCH',
      });
      if (res.ok) {
        setData((prev) =>
          prev.map((row) =>
            row.id === id ? { ...row, surveyed: true } : row
          )
        );
      }
    } catch (err) {
      console.error('Failed to update surveyed:', err);
    }
  };

  const renderItem = ({ item }: { item: UserData }) => {
    const reminderDate = new Date(item.created_at);
    reminderDate.setMonth(reminderDate.getMonth() + 9);
    const isReminderPast = reminderDate < new Date();

    return (
      <StyledView className="bg-white p-4 rounded-lg shadow-md mb-4 mx-4">
        <StyledView className="flex-row justify-between items-center mb-2">
          <StyledText className="text-lg font-bold text-gray-800">{item.name}</StyledText>
          <StyledText className="text-sm font-semibold text-gray-600">ID: {item.id}</StyledText>
        </StyledView>
        <StyledText className="text-gray-600 mb-1">Age: {item.age}</StyledText>
        <StyledText className="text-gray-600 mb-2">Medical History: {item.medical_bg_mother || 'N/A'}</StyledText>
        <StyledView className="border-t border-gray-200 pt-2 flex-row justify-between items-center">
          <StyledView>
            <StyledText className="text-sm text-gray-500">Reminder Date</StyledText>
            <StyledText className={`font-semibold ${isReminderPast ? 'text-red-600' : 'text-blue-600'}`}>
              {reminderDate.toLocaleDateString()}
            </StyledText>
          </StyledView>
          <StyledTouchableOpacity
            onPress={() => markSurveyed(item.id)}
            disabled={item.surveyed}
            className={`px-4 py-2 rounded-full ${
              item.surveyed ? 'bg-green-500' : 'bg-blue-500'
            }`}
          >
            <StyledText className="text-white font-bold text-sm">
              {item.surveyed ? '✓ Surveyed' : 'Mark Surveyed'}
            </StyledText>
          </StyledTouchableOpacity>
        </StyledView>
      </StyledView>
    );
  };


  if (loading) {
    return (
      <StyledView className="flex-1 justify-center items-center bg-gray-50">
        <ActivityIndicator size="large" color="#f97316" />
        <StyledText className="mt-2 text-gray-600">Loading Dashboard...</StyledText>
      </StyledView>
    );
  }

  if (error) {
    return (
      <StyledView className="flex-1 justify-center items-center bg-gray-50">
        <StyledText className="text-red-600 text-center">⚠️ Error: {error}</StyledText>
      </StyledView>
    );
  }

  return (
    <StyledSafeAreaView className="flex-1 bg-gray-50">
      <StyledText className="text-3xl font-bold my-4 mx-4 text-gray-800">Dashboard</StyledText>
      <FlatList
        data={data}
        renderItem={renderItem}
        keyExtractor={(item) => item.id.toString()}
        ListEmptyComponent={<StyledText className="text-center text-gray-500 mt-10">No data found.</StyledText>}
      />
    </StyledSafeAreaView>
  );
};

export default UserDashboardScreen;