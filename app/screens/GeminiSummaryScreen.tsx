import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, SafeAreaView, ActivityIndicator, Alert } from 'react-native';
import { styled } from 'nativewind';
import AsyncStorage from '@react-native-async-storage/async-storage';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledSafeAreaView = styled(SafeAreaView);

const mockReport = `
Top 3 Risks:
1. Anaemia: Based on the provided data, there is a notable probability of developing anaemia.
2. Short inter-pregnancy interval: The time since the last pregnancy is shorter than recommended, which can pose certain risks.
3. Hypertension: There is a mild to moderate risk of developing high blood pressure during this pregnancy.

Explanation of Risks:
- Anaemia: This condition means you have a lower than normal number of red blood cells. It can cause fatigue and other complications if not managed.
- Short inter-pregnancy interval: This can increase the risk of preterm birth and low birth weight. It's important to ensure adequate nutritional recovery.
- Hypertension: High blood pressure can affect the placenta and fetal growth. It requires regular monitoring.

Suggested Next Steps:
1. Blood Test: A complete blood count (CBC) is recommended to confirm anaemia and check haemoglobin levels.
2. Regular BP Monitoring: Monitor blood pressure at every visit.
3. Nutritional Counseling: Discuss dietary needs with a healthcare provider.

Visit Frequency:
- It is recommended to have bi-weekly check-ups for the next two months to monitor the identified risks, then re-evaluate.

Dietary Suggestions:
- Increase intake of iron-rich foods like spinach, lentils, and red meat.
- Ensure adequate folic acid and vitamin B12.
- Reduce salt intake to help manage blood pressure.

Positive Encouragement:
With proactive monitoring and care, these risks can be effectively managed. Remember to communicate openly with your healthcare provider and prioritize your well-being. A healthy pregnancy is achievable.
`;

const GeminiSummaryScreen = () => {
    const [report, setReport] = useState('');
    const [loading, setLoading] = useState(true);
    const [payload, setPayload] = useState<any>(null);

    useEffect(() => {
        const loadDataAndGenerateReport = async () => {
            try {
                const stored = await AsyncStorage.getItem("lastPredictionResponse");
                if (stored) {
                    setPayload(JSON.parse(stored));
                    // Simulate AI report generation
                    setTimeout(() => {
                        setReport(mockReport);
                        setLoading(false);
                    }, 1500);
                } else {
                    setLoading(false);
                }
            } catch (e) {
                console.warn("Failed to process data", e);
                setLoading(false);
            }
        };
        loadDataAndGenerateReport();
    }, []);

    if (loading) {
        return (
            <StyledSafeAreaView className="flex-1 justify-center items-center bg-gray-50">
                <ActivityIndicator size="large" color="#4f46e5" />
                <StyledText className="mt-4 text-lg text-gray-600">Generating AI Report...</StyledText>
            </StyledSafeAreaView>
        );
    }

    if (!payload) {
        return (
            <StyledSafeAreaView className="flex-1 justify-center items-center p-6 bg-white">
                <StyledText className="text-xl font-semibold text-center">No data available to generate a report.</StyledText>
            </StyledSafeAreaView>
        );
    }

    return (
        <StyledSafeAreaView className="flex-1 bg-gray-50">
            <ScrollView>
                <StyledView className="p-6">
                    <StyledText className="text-3xl font-bold text-blue-700 mb-4">AI-Powered Risk Report</StyledText>
                    <StyledView className="bg-white p-6 rounded-2xl shadow-md">
                        <StyledText className="text-gray-700 leading-relaxed whitespace-pre-wrap">{report}</StyledText>
                         <StyledText className="text-sm text-gray-500 mt-6 italic">Note: PDF download is not available in this version.</StyledText>
                    </StyledView>
                </StyledView>
            </ScrollView>
        </StyledSafeAreaView>
    );
};

export default GeminiSummaryScreen;