import React, { useContext } from "react";
import { Text, TextProps, StyleProp, TextStyle } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";

type TextType = "text" | "subtitle" | "title";

interface ThemedTextProps extends TextProps {
  type?: TextType;
  style?: StyleProp<TextStyle>;
}

export default function ThemedText({
  style,
  type = "subtitle",
  ...props
}: ThemedTextProps) {
  const { theme } = useTheme();

  const fontSizes: Record<TextType, number> = {
    title: 19.5,
    subtitle: 16,
    text: 14,
  };

  return (
    <Text
      style={[
        {
          color: type === "title" ? theme.title : theme.subTitle,
          fontSize: fontSizes[type],
          fontFamily: "Lexend-Bold",
        },
        style,
      ]}
      {...props}
    />
  );
}
