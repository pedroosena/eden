import { View, Text } from "react-native";
import React from "react";
import ThemedText from "../themedComponents/ThemedText";

import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";

export default function HeaderTitle() {
  const { theme } = useTheme();
  return (
    <View style={styles.container}>
      <ThemedText type="title" style={[{ color: theme.primary }, styles.title]}>
        Olá, Usuário!
      </ThemedText>
      <ThemedText type="subtitle">Lorem Ipsum is simply dummy text </ThemedText>
    </View>
  );
}
