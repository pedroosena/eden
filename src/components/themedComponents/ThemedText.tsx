import React, { useContext } from "react";
import { Text, TextProps, StyleProp, TextStyle } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";
import { MotiText } from "moti";

type TextType = "text" | "subtitle" | "title";

interface ThemedTextProps extends TextProps {
  type?: TextType;
  color?: string;
  style?: StyleProp<TextStyle>;
}

export default function ThemedText({
  style,
  type = "subtitle",
  color,
  ...props
}: ThemedTextProps) {
  const { theme } = useTheme();

  const fontSizes: Record<TextType, number> = {
    title: 19.5,
    subtitle: 16,
    text: 14,
  };

  const customColor = color
    ? color
    : type === "title"
    ? theme.title
    : theme.subTitle;

  return (
    <Text
      style={[
        {
          color: customColor,
          fontSize: fontSizes[type],
          fontFamily: "Lexend-Bold",
        },
        style,
      ]}
      {...props}
    />
  );
}
