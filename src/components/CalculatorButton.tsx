import { Colors } from "@/constants/theme";
import { globalStyles } from "@/styles/global-styles";
import * as Haptics from "expo-haptics";
import React from "react";
import { Pressable, Text, useWindowDimensions } from "react-native";

interface Props {
  label: string;
  color?: string;
  blackText?: boolean;
  onPress: () => void;
  doubleSize?: boolean;
}

const CalculatorButton: React.FC<Props> = ({
  label,
  color = Colors.darkGray,
  onPress,
  blackText = false,
  doubleSize = false,
}) => {
  const { width } = useWindowDimensions();

  // Define screen spacing matching row styles
  const paddingHorizontal = 30; // padding horizontal for the container row
  const gap = 15; // spacing between buttons
  
  // Calculate standard button width (4 columns)
  const totalPadding = paddingHorizontal * 2;
  const totalGaps = gap * 3;
  const buttonWidth = (width - totalPadding - totalGaps) / 4;

  return (
    <Pressable
      style={({ pressed }) => ({
        ...globalStyles.button,
        backgroundColor: color,
        opacity: pressed ? 0.8 : 1,
        width: doubleSize ? (buttonWidth * 2) + gap : buttonWidth,
        height: buttonWidth,
        borderRadius: buttonWidth / 2,
      })}
      onPress={() => {
        Haptics.selectionAsync();
        onPress();
      }}
    >
      <Text
        style={{
          ...globalStyles.buttonText,
          color: blackText ? "black" : "white",
          fontSize: buttonWidth * 0.35, // scale text size proportionally
        }}
      >
        {label}
      </Text>
    </Pressable>
  );
};

export default CalculatorButton;

