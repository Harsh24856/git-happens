import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { styled } from 'nativewind';
import { useNavigation, useRoute, RouteProp } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

type PostDeliveryResultScreenNavigationProp = StackNavigationProp<RootStackParamList, 'PostDeliveryResult'>;
type PostDeliveryResultScreenRouteProp = RouteProp<RootStackParamList, 'PostDeliveryResult'>;

const PostDeliveryResultScreen = () => {
  const navigation = useNavigation<PostDeliveryResultScreenNavigationProp>();
  const route = useRoute<PostDeliveryResultScreenRouteProp>();
  const [record, setRecord] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRecord = async () => {
      let foundRecord = route.params?.record;
      if (!foundRecord) {
        try {
          const raw = await AsyncStorage.getItem("lastPostDeliveryRecord");
          if (raw) {
            foundRecord = JSON.parse(raw);
          }
        } catch (err) {
          console.warn("Could not read lastPostDeliveryRecord:", err);
        }
      }
      setRecord(foundRecord);
      setLoading(false);
    };
    loadRecord();
  }, [route.params?.record]);

  const prettyDate = (d: string | undefined) => {
    if (!d) return "-";
    try {
      const dt = new Date(d);
      if (isNaN(dt.getTime())) return d;
      return dt.toLocaleString();
    } catch {
      return d;
    }
  };

  if (loading) {
      return <StyledView className="flex-1 justify-center items-center"><ActivityIndicator size="large" /></StyledView>;
  }

  if (!record) {
    return (
      <StyledSafeAreaView className="flex-1 justify-center items-center p-8 bg-white">
        <StyledText className="text-xl font-semibold text-center mb-4">No Record Available</StyledText>
        <StyledText className="text-gray-600 text-center mb-6">We couldn't find a recently submitted record.</StyledText>
        <StyledView className="flex-row gap-4">
            <StyledTouchableOpacity onPress={() => navigation.navigate('PostDel')} className="px-6 py-3 bg-orange-600 rounded-lg">
                <StyledText className="text-white font-bold">Submit New</StyledText>
            </StyledTouchableOpacity>
            <StyledTouchableOpacity onPress={() => navigation.navigate('Home')} className="px-6 py-3 bg-gray-200 rounded-lg">
                <StyledText className="text-gray-800 font-bold">Go Home</StyledText>
            </StyledTouchableOpacity>
        </StyledView>
      </StyledSafeAreaView>
    );
  }

  const DetailRow = ({ label, value }: { label: string, value: string | number | null | undefined }) => (
      <StyledView className="flex-row justify-between py-3 border-b border-gray-100">
          <StyledText className="font-medium text-gray-700">{label}</StyledText>
          <StyledText className="text-gray-900 text-right w-1/2">{value ?? '-'}</StyledText>
      </StyledView>
  );

  return (
    <StyledSafeAreaView className="flex-1 bg-gray-50">
        <ScrollView>
            <StyledView className="p-6">
                <StyledView className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                    <StyledText className="text-2xl font-semibold text-orange-700 mb-2">Submission Successful</StyledText>
                    <StyledText className="text-sm text-gray-600 mb-6">The following information was recorded successfully.</StyledText>

                    <StyledView className="space-y-2">
                        <DetailRow label="Mother's Name" value={record.mother_name} />
                        <DetailRow label="Delivery Date" value={record.delivery_date?.slice?.(0, 10) || record.delivery_date} />
                        <DetailRow label="Complications" value={record.complications || 'None'} />
                        <DetailRow label="Child Weight (kg)" value={record.child_weight_kg ?? record.child_weight} />
                        <DetailRow label="Child Diseases" value={record.child_diseases ? String(record.child_diseases) : 'None'} />
                        <DetailRow label="Notes" value={record.notes || 'None'} />
                        <DetailRow label="Submitted At" value={prettyDate(record.submitted_at || record.created_at)} />
                        <DetailRow label="Record ID" value={record.id} />
                    </StyledView>

                    <StyledView className="mt-8 flex-row gap-3">
                        <StyledTouchableOpacity onPress={() => navigation.navigate('PostDel')} className="flex-1 py-3 bg-orange-600 rounded-lg">
                            <StyledText className="text-white font-bold text-center">Submit Another</StyledText>
                        </StyledTouchableOpacity>
                        <StyledTouchableOpacity onPress={() => navigation.navigate('Home')} className="flex-1 py-3 bg-gray-200 rounded-lg">
                            <StyledText className="text-gray-800 font-bold text-center">Go Home</StyledText>
                        </StyledTouchableOpacity>
                    </StyledView>
                </StyledView>
            </StyledView>
        </ScrollView>
    </StyledSafeAreaView>
  );
};

export default PostDeliveryResultScreen;