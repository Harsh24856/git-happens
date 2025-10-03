import React, { useState } from 'react';
import { ScrollView, View, Text, TouchableOpacity, SafeAreaView } from 'react-native';
import { styled } from 'nativewind';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { RootStackParamList } from '../navigation/types';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

type FieldGuideScreenNavigationProp = StackNavigationProp<RootStackParamList, 'FieldGuide'>;

const sections = [
  { id: 'overview', title: 'Overview', icon: '📋' },
  { id: 'screening', title: 'Screening Process', icon: '🔍' },
  { id: 'risk-assessment', title: 'Risk Assessment', icon: '⚠️' },
  { id: 'counseling', title: 'Counseling', icon: '💬' },
  { id: 'referrals', title: 'Referrals', icon: '🏥' },
];

const content: { [key: string]: { title: string; content: string } } = {
    overview: {
      title: "Field Worker Guide Overview",
      content: `Welcome to the Maternal Health Screening System.\n\nThis guide will help you effectively use the offline-first maternal health screening and counseling system designed for serving underserved pregnant women in BPL households.\n\nKey Objectives:\n- Deliver risk screening and counseling\n- Provide culturally sensitive health education\n- Identify high-risk cases for immediate referral`
    },
    screening: {
      title: "Screening Process Guidelines",
      content: `Maternal Health Screening Process\n\nPre-Delivery Screening Workflow:\n1. Initial Assessment\n2. Health Data Collection\n3. Risk Factor Identification\n4. Immediate Actions\n\nPost-Delivery Screening:\n1. Recovery Assessment\n2. Newborn Health Check`
    },
    "risk-assessment": {
      title: "Understanding Risk Assessment",
      content: `AI-Powered Risk Assessment System\n\nRisk Categories:\n- Low Risk (Green)\n- Medium Risk (Yellow)\n- High Risk (Red)\n\nKey Risk Indicators:\n- Maternal Factors\n- Pregnancy-Related Factors\n- Social Risk Factors`
    },
    counseling: {
      title: "Culturally Sensitive Counseling",
      content: `Counseling Guidelines for Field Workers\n\nPrinciples:\n1. Respect Local Customs\n2. Use Clear Language\n3. Involve Family\n\nKey Topics:\n- Nutrition\n- Warning Signs\n- Birth Preparedness\n- Family Planning`
    },
    referrals: {
      title: "Referrals and Follow-up",
      content: `Referral and Follow-up System\n\nWhen to Refer Immediately:\n- Emergency Referrals (call supervisor)\n- Urgent Referrals (within 24 hours)\n- Routine Referrals (within 1 week)\n\nProcess:\n1. Document the Case\n2. Contact Appropriate Level\n3. Follow-up Tracking`
    },
};


const FieldGuideScreen = () => {
  const navigation = useNavigation<FieldGuideScreenNavigationProp>();
  const [selectedSection, setSelectedSection] = useState('overview');

  return (
    <StyledSafeAreaView className="flex-1 bg-gray-50">
        <StyledView className="bg-blue-600 p-6">
            <StyledText className="text-3xl font-bold text-white text-center">Field Worker Guide</StyledText>
        </StyledView>
        <StyledView className="flex-1 flex-row">
            {/* Sidebar */}
            <StyledView className="w-1/3 bg-gray-100 p-2 border-r border-gray-200">
                <ScrollView>
                    {sections.map((section) => (
                        <StyledTouchableOpacity
                            key={section.id}
                            onPress={() => setSelectedSection(section.id)}
                            className={`p-3 rounded-lg mb-2 ${selectedSection === section.id ? 'bg-blue-200' : 'bg-gray-50'}`}
                        >
                            <StyledText className={`font-semibold ${selectedSection === section.id ? 'text-blue-700' : 'text-gray-700'}`}>
                                {section.icon} {section.title}
                            </StyledText>
                        </StyledTouchableOpacity>
                    ))}
                </ScrollView>
            </StyledView>

            {/* Content */}
            <StyledView className="flex-1 p-4">
                <ScrollView>
                    <StyledText className="text-2xl font-bold text-gray-800 mb-4">{content[selectedSection].title}</StyledText>
                    <StyledText className="text-base text-gray-700 leading-relaxed">{content[selectedSection].content}</StyledText>
                     <StyledTouchableOpacity
                        onPress={() => navigation.navigate('PrePeg')}
                        className="mt-6 bg-pink-500 p-3 rounded-lg"
                    >
                        <StyledText className="text-white font-bold text-center">Start Pre-Delivery Screening</StyledText>
                    </StyledTouchableOpacity>
                </ScrollView>
            </StyledView>
        </StyledView>
    </StyledSafeAreaView>
  );
};

export default FieldGuideScreen;