import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Modal, FlatList, SafeAreaView } from 'react-native';
import { styled } from 'nativewind';

const StyledView = styled(View);
const StyledText = styled(Text);
const StyledTouchableOpacity = styled(TouchableOpacity);
const StyledSafeAreaView = styled(SafeAreaView);

interface Props {
  options: string[];
  value: string[];
  onChange: (value: string[]) => void;
  placeholder: string;
}

const MultiSelectDropdown = ({ options, value, onChange, placeholder }: Props) => {
  const [modalVisible, setModalVisible] = useState(false);

  const toggleOption = (opt: string) => {
    if (value.includes(opt)) {
      onChange(value.filter((v) => v !== opt));
    } else {
      if (opt === 'None') {
        onChange(['None']);
      } else {
        onChange([...value.filter((v) => v !== 'None'), opt]);
      }
    }
  };

  const renderItem = ({ item }: { item: string }) => (
    <StyledTouchableOpacity onPress={() => toggleOption(item)} className="flex-row items-center p-4 border-b border-gray-200">
      <StyledView className={`w-6 h-6 border-2 rounded mr-4 ${value.includes(item) ? 'bg-blue-500 border-blue-500' : 'border-gray-400'}`}>
        {value.includes(item) && <StyledText className="text-white text-center font-bold">✓</StyledText>}
      </StyledView>
      <StyledText className="text-base text-gray-800">{item}</StyledText>
    </StyledTouchableOpacity>
  );

  return (
    <StyledView>
      <StyledTouchableOpacity
        onPress={() => setModalVisible(true)}
        className="w-full p-4 border border-gray-300 rounded-xl"
      >
        {value.length === 0 ? (
          <StyledText className="text-gray-500">{placeholder}</StyledText>
        ) : (
          <StyledText className="text-gray-800">{value.join(', ')}</StyledText>
        )}
      </StyledTouchableOpacity>

      <Modal
        animationType="slide"
        transparent={false}
        visible={modalVisible}
        onRequestClose={() => setModalVisible(false)}
      >
        <StyledSafeAreaView className="flex-1">
          <StyledView className="flex-row justify-between items-center p-4 border-b border-gray-200">
            <StyledText className="text-xl font-bold">Select Options</StyledText>
            <StyledTouchableOpacity onPress={() => setModalVisible(false)}>
              <StyledText className="text-blue-500 font-semibold text-lg">Done</StyledText>
            </StyledTouchableOpacity>
          </StyledView>
          <FlatList
            data={options}
            renderItem={renderItem}
            keyExtractor={(item) => item}
          />
        </StyledSafeAreaView>
      </Modal>
    </StyledView>
  );
};

export default MultiSelectDropdown;