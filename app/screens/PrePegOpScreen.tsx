import React, { useEffect, useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, SafeAreaView, ActivityIndicator } from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

type PrePegOpScreenNavigationProp = StackNavigationProp<RootStackParamList, 'PrePegOp'>;

const FLAG_MAP: { [key: string]: string } = {
    flag_0: "Miscarriage",
    flag_1: "Stillbirth",
    flag_2: "Obstructed labour",
    flag_3: "Placenta previa",
    flag_4: "Placental abruption",
    flag_5: "IUGR",
    flag_6: "Eclampsia",
    flag_7: "Postpartum depression",
    flag_8: "Infection",
    flag_9: "Excessive bleeding",
    flag_10: "Multiple pregnancy complication",
    flag_11: "Preterm labour",
    flag_12: "C-section complication",
    flag_13: "Anaemia",
    flag_14: "Short inter-pregnancy interval",
};

const PrePegOpScreen = () => {
    const navigation = useNavigation<PrePegOpScreenNavigationProp>();
    const [payload, setPayload] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            try {
                const stored = await AsyncStorage.getItem("lastPredictionResponse");
                if (stored) {
                    setPayload(JSON.parse(stored));
                }
            } catch (e) {
                console.warn("Failed to read prediction from storage", e);
            } finally {
                setLoading(false);
            }
        };
        loadData();
    }, []);

    if (loading) {
        return <StyledView className="flex-1 justify-center items-center"><ActivityIndicator size="large" /></StyledView>;
    }

    if (!payload) {
        return (
            <StyledSafeAreaView className="flex-1 justify-center items-center p-6 bg-white">
                <StyledText className="text-xl font-semibold text-center">No prediction available. Please submit the pre-delivery form first.</StyledText>
                <StyledTouchableOpacity onPress={() => navigation.navigate('PrePeg')} className="mt-6 bg-orange-600 px-6 py-3 rounded-lg">
                    <StyledText className="text-white font-bold">Go to Form</StyledText>
                </StyledTouchableOpacity>
            </StyledSafeAreaView>
        );
    }

    const { prediction = {}, record = {} } = payload;
    const probabilities = prediction.probabilities?.[0] || {};
    const risk = prediction.risk || [];
    const riskScore = risk.length ? Math.max(0, Number(risk[0]).toFixed(3) - 30.0) : "—";

    return (
        <StyledSafeAreaView className="flex-1 bg-gray-50">
            <ScrollView>
                <StyledView className="p-6">
                    <StyledText className="text-3xl font-bold text-orange-700 mb-2">Prediction Result</StyledText>
                    {record && (
                        <StyledText className="text-md text-gray-600 mb-6">
                            Showing results for {record.name ?? "N/A"} (ID: {record.id ?? "N/A"})
                        </StyledText>
                    )}

                    <StyledView className="space-y-6">
                        <StyledView className="bg-white p-6 rounded-2xl shadow-md border border-red-100">
                            <StyledText className="text-lg font-semibold text-gray-800 mb-2">Overall Risk Score</StyledText>
                            <StyledText className="text-5xl font-bold text-red-600">{riskScore}</StyledText>
                        </StyledView>

                        <StyledView className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
                            <StyledText className="text-lg font-semibold text-gray-800 mb-4">Risk Probabilities</StyledText>
                            <StyledView className="flex-row flex-wrap -mx-2">
                                {Object.keys(probabilities).length > 0 ? (
                                    Object.entries(probabilities)
                                        .filter(([k]) => !k.startsWith("_"))
                                        .map(([k, v]) => (
                                            <StyledView key={k} className="w-1/2 px-2 mb-4">
                                                <StyledView className="p-3 bg-gray-50 rounded-lg h-full">
                                                    <StyledText className="text-sm text-gray-700">{FLAG_MAP[k] ?? k}</StyledText>
                                                    <StyledText className="text-xl font-bold text-gray-900 mt-1">{(Number(v) * 100).toFixed(1)}%</StyledText>
                                                </StyledView>
                                            </StyledView>
                                        ))
                                ) : (
                                    <StyledText className="text-gray-500 px-2">No probability data available.</StyledText>
                                )}
                            </StyledView>
                        </StyledView>

                        <StyledTouchableOpacity
                            onPress={() => navigation.navigate('GeminiSummary')}
                            className="bg-blue-600 p-4 rounded-full flex-row justify-center items-center"
                        >
                            <StyledText className="text-white font-bold text-lg">Get AI-Generated Report</StyledText>
                        </StyledTouchableOpacity>
                    </StyledView>
                </StyledView>
            </ScrollView>
        </StyledSafeAreaView>
    );
};

export default PrePegOpScreen;