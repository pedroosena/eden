import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";
import * as Progress from "react-native-progress";

import ThemedView from "../themedComponents/ThemedView";
import ThemedText from "../themedComponents/ThemedText";

import styles from "./styles";

import { useTheme } from "../../contexts/ThemeContext";
import { getTrailDetails } from "../../../services/trailService";

export default function TrailItem({ data, horizontal }) {
  const { theme } = useTheme();
  const [plant, setPlant] = useState([])

  useEffect(() => {
    async function fetchTrailDetals() {
  
      const result = await getTrailDetails(data.plant_id)
      setPlant(result[0]);
    }
  
    fetchTrailDetals();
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

      <View style={styles.progressContainer}>
        <Progress.Bar
          style={styles.progress}
          progress={data?.progresso / 100}
          color={theme.primary}
          unfilledColor="rgba(80, 112, 77, 0.8)"
          borderWidth={0}
          height={horizontal ? 8 : 10}
          width={null}
        />
        <ThemedText
          type='text'
          style={[styles.description, { fontSize: horizontal ? 10 : 13} ]}
        >
          {data?.progresso}%
        </ThemedText>
      </View>
    </ThemedView>
  );
}
