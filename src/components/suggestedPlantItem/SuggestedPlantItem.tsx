import { TouchableOpacity } from "react-native";
import React from "react";

import ThemedView from "../themedComponents/ThemedView";
import ThemedText from "../themedComponents/ThemedText";

import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";


function SuggestedPlantItem({ data, onPress }) {
  const { theme } = useTheme();

  return (
    <ThemedView
      type="foreground"
      style={styles.horizontalContainer}
    >
      <TouchableOpacity onPress={onPress}>
        <ThemedText
          type="text"
          style={{ color: theme.primary }}
        >
          {data?.pt_name ? data?.pt_name : data?.common_name}
        </ThemedText>
        <ThemedText type="text" style={styles.description}>
          {data?.scientific_name}
        </ThemedText>

      </TouchableOpacity>
    </ThemedView>
  );
}

export default React.memo(SuggestedPlantItem)