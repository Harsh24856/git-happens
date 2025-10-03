import React, { useState } from 'react';
import { ScrollView, View, Text, TextInput, TouchableOpacity, Alert, SafeAreaView } from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { API_BASE_URL } from '../config/config';
import MultiSelectDropdown from '../components/MultiSelectDropdown';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTextInput = styled(TextInput);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

type PrePegScreenNavigationProp = StackNavigationProp<RootStackParamList, 'PrePeg'>;

const initialFormData = {
  name: '',
  age: '',
  past_pregnancy_count: '',
  blood_group_mother: '',
  blood_group_father: '',
  medical_bg_mother: [] as string[],
  medical_bg_father: [] as string[],
  years_since_last_pregnancy: '',
  delivery_type: '',
  haemoglobin: '',
};

const medicalOptions = [
    "None", "Diabetes", "Hypertension", "Thyroid Disorder", "Anaemia",
    "Heart Disease", "Kidney Disease", "Epilepsy", "Asthma / Respiratory Illness",
    "Genetic Disorder", "Mental Health Condition", "Other Chronic Illness",
];

const PrePegScreen = () => {
  const navigation = useNavigation<PrePegScreenNavigationProp>();
  const [formData, setFormData] = useState(initialFormData);
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (name: string, value: string) => {
    setFormData((p) => ({ ...p, [name]: value }));
  };

  const handleMultiSelectChange = (name: 'medical_bg_mother' | 'medical_bg_father', value: string[]) => {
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
    const required = Object.keys(initialFormData);
    const missing = required.filter((k) => {
      const key = k as keyof typeof initialFormData;
      const v = formData[key];
      if (Array.isArray(v)) return v.length === 0;
      return !v?.toString().trim();
    });

    if (missing.length) {
      Alert.alert('Missing Fields', `Please complete: ${missing.join(', ')}`);
      return;
    }

    const payload = {
      ...formData,
      age: Number(formData.age),
      past_pregnancy_count: Number(formData.past_pregnancy_count),
      years_since_last_pregnancy: Number(formData.years_since_last_pregnancy),
      haemoglobin: parseFloat(formData.haemoglobin),
      medical_bg_mother: formData.medical_bg_mother.join(','),
      medical_bg_father: formData.medical_bg_father.join(','),
    };

    setSubmitting(true);
    try {
      const token = await AsyncStorage.getItem('token');
      const res = await fetch(`${API_BASE_URL}/maternal-health`, {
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
        Alert.alert('Submission Failed', data.error || 'Failed to submit');
        return;
      }

      await AsyncStorage.setItem('lastPredictionResponse', JSON.stringify(data));
      navigation.navigate('PrePegOp');
    } catch (err) {
      setSubmitting(false);
      Alert.alert('Server Error', 'An unexpected error occurred. Please try again.');
    }
  };

  return (
    <StyledSafeAreaView className="flex-1 bg-white">
      <ScrollView>
        <StyledView className="p-6">
          <StyledText className="text-2xl font-semibold text-orange-700 mb-1">Pre-Delivery Data</StyledText>
          <StyledText className="text-sm text-gray-600 mb-6">Please fill in the details below carefully.</StyledText>

          <StyledView className="space-y-4">
            <StyledView>
              <StyledText className="text-sm font-medium text-gray-700 mb-1">Name</StyledText>
              <StyledTextInput value={formData.name} onChangeText={(text) => handleChange('name', text)} className="w-full p-3 border border-gray-300 rounded-xl" />
            </StyledView>

            <StyledView>
              <StyledText className="text-sm font-medium text-gray-700 mb-1">Age</StyledText>
              <StyledTextInput value={formData.age} onChangeText={(text) => handleNumberChange('age', text)} keyboardType="numeric" className="w-full p-3 border border-gray-300 rounded-xl" />
            </StyledView>

            <StyledView>
                <StyledText className="text-sm font-medium text-gray-700 mb-1">Past Pregnancy Count</StyledText>
                <StyledTextInput value={formData.past_pregnancy_count} onChangeText={(text) => handleNumberChange('past_pregnancy_count', text)} keyboardType="numeric" className="w-full p-3 border border-gray-300 rounded-xl" />
            </StyledView>

            <StyledView>
                <StyledText className="text-sm font-medium text-gray-700 mb-1">Blood Group (Mother)</StyledText>
                <StyledTextInput value={formData.blood_group_mother} onChangeText={(text) => handleChange('blood_group_mother', text)} placeholder="e.g. A+" className="w-full p-3 border border-gray-300 rounded-xl" />
            </StyledView>

            <StyledView>
                <StyledText className="text-sm font-medium text-gray-700 mb-1">Blood Group (Father)</StyledText>
                <StyledTextInput value={formData.blood_group_father} onChangeText={(text) => handleChange('blood_group_father', text)} placeholder="e.g. O-" className="w-full p-3 border border-gray-300 rounded-xl" />
            </StyledView>

            <StyledView>
                <StyledText className="text-sm font-medium text-gray-700 mb-1">Medical Background (Mother)</StyledText>
                <MultiSelectDropdown options={medicalOptions} value={formData.medical_bg_mother} onChange={(selected) => handleMultiSelectChange('medical_bg_mother', selected)} placeholder="Select medical conditions" />
            </StyledView>

            <StyledView>
                <StyledText className="text-sm font-medium text-gray-700 mb-1">Medical Background (Father)</StyledText>
                <MultiSelectDropdown options={medicalOptions} value={formData.medical_bg_father} onChange={(selected) => handleMultiSelectChange('medical_bg_father', selected)} placeholder="Select medical conditions" />
            </StyledView>

            <StyledView>
                <StyledText className="text-sm font-medium text-gray-700 mb-1">Years Since Last Pregnancy</StyledText>
                <StyledTextInput value={formData.years_since_last_pregnancy} onChangeText={(text) => handleNumberChange('years_since_last_pregnancy', text)} keyboardType="numeric" className="w-full p-3 border border-gray-300 rounded-xl" />
            </StyledView>

            <StyledView>
                <StyledText className="text-sm font-medium text-gray-700 mb-1">Delivery Type</StyledText>
                <StyledTextInput value={formData.delivery_type} onChangeText={(text) => handleChange('delivery_type', text)} placeholder="Normal, C-Section, Other" className="w-full p-3 border border-gray-300 rounded-xl" />
            </StyledView>

            <StyledView>
                <StyledText className="text-sm font-medium text-gray-700 mb-1">Haemoglobin (g/dL)</StyledText>
                <StyledTextInput value={formData.haemoglobin} onChangeText={(text) => handleNumberChange('haemoglobin', text)} keyboardType="numeric" placeholder="e.g., 12.0" className="w-full p-3 border border-gray-300 rounded-xl" />
            </StyledView>

            <StyledView className="flex-row gap-3 pt-4">
              <StyledTouchableOpacity onPress={handleSubmit} disabled={submitting} className={`flex-1 py-3 rounded-xl ${submitting ? 'bg-gray-400' : 'bg-orange-600'}`}>
                <StyledText className="text-white text-center font-semibold">{submitting ? 'Submitting...' : 'Submit Data'}</StyledText>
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

export default PrePegScreen;