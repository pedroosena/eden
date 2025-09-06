import { View, Text, TouchableOpacity, Pressable } from "react-native";
import React, { useEffect, useState } from "react";
import * as Progress from "react-native-progress";

import ThemedView from "../themedComponents/ThemedView";
import ThemedText from "../themedComponents/ThemedText";

import styles from "./styles";

import { useTheme } from "../../contexts/ThemeContext";
import { getPlant } from "../../../services/plantService";

export default function SuggestedPlantItem({ data, horizontal, onPress }) {
  const { theme } = useTheme();
  const [plant, setPlant] = useState([]);

  useEffect(() => {
    async function SuggestedPlantDetals() {
      const result = await getPlant(data.plant_id);
      setPlant(result);
    }

    SuggestedPlantDetals();
  }, []);

  return (
    <ThemedView
      type="foreground"
      style={horizontal ? styles.horizontalContainer : styles.verticalContainer}
    >
      <TouchableOpacity onPress={onPress}>
        <ThemedText
          type={horizontal ? "text" : "subtitle"}
          style={{ color: theme.primary }}
        >
          {plant?.pt_name ? plant?.pt_name : plant?.common_name}
        </ThemedText>
        <ThemedText type="text" style={styles.description}>
          {plant?.scientific_name}
        </ThemedText>

      </TouchableOpacity>
    </ThemedView>


  );
}
