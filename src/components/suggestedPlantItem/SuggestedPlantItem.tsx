import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";
import * as Progress from "react-native-progress";

import ThemedView from "../themedComponents/ThemedView";
import ThemedText from "../themedComponents/ThemedText";

import styles from "./styles";

import { useTheme } from "../../contexts/ThemeContext";
import { getPlantById, getSuggestedPlants} from "../../../services/trailService";

export default function SuggestedPlantItem({ data, horizontal }) {
  const { theme } = useTheme();
  const [plant, setPlant] = useState([])

  useEffect(() => {
    async function fetchSuggestedPlantsDetals() {
  
      const result = await getPlantById(data.plant_id)
      setPlant(result[0]);
    }
  
    fetchSuggestedPlantsDetals();
  }, []);
  

  return (
    
    <ThemedView
      type="foreground"
      style={horizontal ? styles.horizontalContainer : styles.verticalContainer}
    >
      <ThemedText
        type={horizontal ? "text" : "subtitle"}
        style={{ color: theme.primary }}
      >
        {plant?.common_name}
      </ThemedText>
      <ThemedText type="text" style={styles.description}>
        {plant?.scientific_name}
      </ThemedText>

    
    </ThemedView>
  );
}
