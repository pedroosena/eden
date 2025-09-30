import { View, Text } from "react-native";
import React from "react";
import ThemedText from "../themedComponents/ThemedText";

import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";

export default function HeaderTitle({
  title,
  subtitle,
}: {
  title: string;
  subtitle: string;
}) {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <ThemedText
        type="title"
        style={[{ color: theme.primary }, styles.title]}
      >
        {title}
      </ThemedText>
      <ThemedText type="subtitle">{subtitle} </ThemedText>
    </View>
  );
}
