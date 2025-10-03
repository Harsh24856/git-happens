import React from 'react';
import { ScrollView, View, Text, TouchableOpacity, SafeAreaView, FlatList, TextInput } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);
const StyledTextInput = styled(TextInput);

const healthTips = [
  {
    id: 1,
    title: "Nutrition During Pregnancy",
    content: "Focus on a balanced diet rich in folic acid, iron, calcium, and protein.",
    category: "Nutrition",
  },
  {
    id: 2,
    title: "Post-Delivery Recovery",
    content: "Take time to rest and recover. Follow your doctor's advice for physical activity.",
    category: "Recovery",
  },
  {
    id: 3,
    title: "Mental Health Awareness",
    content: "Pregnancy and post-delivery can bring emotional challenges. Talk about your feelings.",
    category: "Mental Health",
  },
  {
    id: 4,
    title: "Exercise Guidelines",
    content: "Light to moderate exercise during pregnancy can help. Always consult your provider first.",
    category: "Fitness",
  }
];

const FeedScreen = () => {
  const renderTip = ({ item }: { item: typeof healthTips[0] }) => (
    <StyledView className="bg-white rounded-2xl shadow-lg p-6 mb-4">
      <StyledText className="text-green-600 font-medium mb-2">{item.category}</StyledText>
      <StyledText className="text-xl font-semibold text-gray-900 mb-3">{item.title}</StyledText>
      <StyledText className="text-gray-600 leading-relaxed">{item.content}</StyledText>
    </StyledView>
  );

  return (
    <StyledSafeAreaView className="flex-1 bg-gray-50">
      <ScrollView>
        <StyledView className="p-6">
          <StyledText className="text-4xl font-bold text-gray-900 text-center mb-4">Health & Wellness Feed</StyledText>
          <StyledText className="text-xl text-gray-600 text-center mb-10">Stay informed with the latest maternal health tips.</StyledText>

          {/* Featured Article */}
          <StyledView className="bg-white rounded-3xl shadow-xl p-6 mb-12">
            <StyledText className="text-green-600 font-semibold mb-2">Featured</StyledText>
            <StyledText className="text-2xl font-bold text-gray-900 mb-4">Complete Guide to Maternal Health Monitoring</StyledText>
            <StyledText className="text-gray-600 mb-6 leading-relaxed">
              Learn about the essential health metrics to track during pregnancy and post-delivery.
            </StyledText>
            <StyledTouchableOpacity className="bg-green-500 p-3 rounded-full">
              <StyledText className="text-white font-medium text-center">Read More</StyledText>
            </StyledTouchableOpacity>
          </StyledView>

          {/* Health Tips */}
          <FlatList
            data={healthTips}
            renderItem={renderTip}
            keyExtractor={(item) => item.id.toString()}
            scrollEnabled={false} // To prevent nested scroll views warning
          />

          {/* Newsletter Signup */}
          <StyledView className="mt-12 bg-green-500 rounded-3xl p-8 items-center">
            <StyledText className="text-2xl font-bold text-white mb-4">Stay Updated</StyledText>
            <StyledText className="text-green-100 mb-6 text-center">Get the latest maternal health tips delivered to you.</StyledText>
            <StyledTextInput
              placeholder="Enter your email"
              placeholderTextColor="#A0AEC0"
              className="w-full bg-white px-4 py-3 rounded-full text-gray-900 mb-4"
            />
            <StyledTouchableOpacity className="w-full bg-white p-3 rounded-full">
              <StyledText className="text-green-600 font-medium text-center">Subscribe</StyledText>
            </StyledTouchableOpacity>
          </StyledView>
        </StyledView>
      </ScrollView>
    </StyledSafeAreaView>
  );
};

export default FeedScreen;