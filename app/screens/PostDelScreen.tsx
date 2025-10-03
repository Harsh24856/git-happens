import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../config/config';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

type PostDelScreenNavigationProp = StackNavigationProp<RootStackParamList, 'PostDel'>;

const initialFormData = {
  mother_name: '',
  delivery_date: '',
  complications: '',
  child_weight: '',
  child_diseases: [] as string[],
  notes: '',
};

const PostDelScreen = () => {
  const navigation = useNavigation<PostDelScreenNavigationProp>();
  const [formData, setFormData] = useState(initialFormData);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (name: string, value: any) => {
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleNumberChange = (name: string, value: string) => {
    const cleaned = value.replace(/[^0-9.]/g, '');
    setFormData((p) => ({ ...p, [name]: cleaned }));
  };

  const resetForm = () => {
    setFormData(initialFormData);
  };

  const handleSubmit = async () => {
    const errors = [];
    if (!formData.mother_name.trim()) errors.push("Mother's name");
    if (!formData.delivery_date) errors.push("Delivery date");
    if (!formData.child_weight || Number(formData.child_weight) <= 0) {
      errors.push("Child weight (must be a positive number)");
    }

    if (errors.length) {
      Alert.alert('Missing or Invalid Fields', `Please correct the following: ${errors.join(', ')}`);
      return;
    }

    const payload = {
      mother_name: formData.mother_name.trim(),
      delivery_date: formData.delivery_date,
      complications: formData.complications.trim() || null,
      child_weight_kg: parseFloat(formData.child_weight),
      child_diseases: Array.isArray(formData.child_diseases) && formData.child_diseases.length
          ? formData.child_diseases.map((s) => String(s).trim()).filter(Boolean)
          : null,
      notes: formData.notes.trim() || null,
      submitted_at: new Date().toISOString(),
    };

    setSubmitting(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await fetch(`${API_BASE_URL}/post-delivery`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token || ''}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      setSubmitting(false);

      if (!res.ok) {
        Alert.alert('Submission Failed', data.error || 'An error occurred during submission.');
        return;
      }

      await AsyncStorage.setItem('lastPostDeliveryRecord', JSON.stringify(data.record));
      navigation.navigate('PostDeliveryResult', { record: data.record || null });
    } catch (err) {
      setSubmitting(false);
      Alert.alert('Server Error', 'An unexpected error occurred. Please try again.');
    }
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
        <ScrollView>
            <StyledView className="p-6">
                <StyledText className="text-2xl font-semibold text-orange-700 mb-1">Post-Delivery Data</StyledText>
                <StyledText className="text-sm text-gray-600 mb-6">Please fill in the details below carefully.</StyledText>

                <StyledView className="space-y-4">
                    <StyledView>
                        <StyledText className="text-sm font-medium text-gray-700 mb-1">Mother's Name</StyledText>
                        <StyledTextInput value={formData.mother_name} onChangeText={(text) => handleChange('mother_name', text)} placeholder="Enter mother's full name" className="w-full p-3 border border-gray-300 rounded-xl" />
                    </StyledView>

                    <StyledView>
                        <StyledText className="text-sm font-medium text-gray-700 mb-1">Date of Delivery</StyledText>
                        <StyledTextInput value={formData.delivery_date} onChangeText={(text) => handleChange('delivery_date', text)} placeholder="YYYY-MM-DD" className="w-full p-3 border border-gray-300 rounded-xl" />
                    </StyledView>

                    <StyledView>
                        <StyledText className="text-sm font-medium text-gray-700 mb-1">Complications During Delivery</StyledText>
                        <StyledTextInput value={formData.complications} onChangeText={(text) => handleChange('complications', text)} placeholder="Describe complications (optional)" multiline numberOfLines={3} className="w-full p-3 border border-gray-300 rounded-xl" />
                    </StyledView>

                    <StyledView>
                        <StyledText className="text-sm font-medium text-gray-700 mb-1">Child Weight at Birth (kg)</StyledText>
                        <StyledTextInput value={formData.child_weight} onChangeText={(text) => handleNumberChange('child_weight', text)} keyboardType="numeric" placeholder="e.g., 3.2" className="w-full p-3 border border-gray-300 rounded-xl" />
                    </StyledView>

                    <StyledView>
                        <StyledText className="text-sm font-medium text-gray-700 mb-1">Known Diseases in Child</StyledText>
                        <StyledTextInput value={Array.isArray(formData.child_diseases) ? formData.child_diseases.join(',') : ''} onChangeText={(text) => handleChange('child_diseases', text.split(','))} placeholder="e.g., Jaundice, Heart condition" className="w-full p-3 border border-gray-300 rounded-xl" />
                        <StyledText className="text-xs text-gray-500 mt-1">Separate multiple diseases with commas.</StyledText>
                    </StyledView>

                    <StyledView>
                        <StyledText className="text-sm font-medium text-gray-700 mb-1">Additional Notes</StyledText>
                        <StyledTextInput value={formData.notes} onChangeText={(text) => handleChange('notes', text)} placeholder="Optional" className="w-full p-3 border border-gray-300 rounded-xl" />
                    </StyledView>

                    <StyledView className="flex-row gap-3 pt-4">
                        <StyledTouchableOpacity onPress={handleSubmit} disabled={submitting} className={`flex-1 py-3 rounded-xl ${submitting ? 'bg-gray-400' : 'bg-orange-600'}`}>
                            <StyledText className="text-white text-center font-semibold">{submitting ? 'Submitting...' : 'Submit'}</StyledText>
                        </StyledTouchableOpacity>
                        <StyledTouchableOpacity onPress={resetForm} disabled={submitting} className="px-5 py-3 rounded-xl border border-gray-300">
                            <StyledText className="text-center font-semibold text-gray-700">Reset</StyledText>
                        </StyledTouchableOpacity>
                    </StyledView>
                </StyledView>
            </StyledView>
        </ScrollView>
    </StyledSafeAreaView>
  );
};

export default PostDelScreen;