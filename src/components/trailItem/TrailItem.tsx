import { View, Text, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import * as Progress from "react-native-progress";

import ThemedView from "../themedComponents/ThemedView";
import ThemedText from "../themedComponents/ThemedText";

import styles from "./styles";

import { useTheme } from "../../contexts/ThemeContext";
import { getPlant } from "../../../services/plantService";

export default function TrailItem({ data, horizontal, onPress }) {
  const { theme } = useTheme();
  const [plant, setPlant] = useState([]);

  useEffect(() => {
    async function fetchTrailDetals() {
      const result = await getPlant(data.plant_id);
      setPlant(result);
    }

    fetchTrailDetals();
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

        <View style={styles.progressContainer}>
          <Progress.Bar
            style={styles.progress}
            progress={data?.step / 6}
            color={theme.primary}
            unfilledColor="rgba(80, 112, 77, 0.8)"
            borderWidth={0}
            height={horizontal ? 8 : 10}
            width={null}
          />
          <ThemedText
            type="text"
            style={[styles.description, { fontSize: horizontal ? 10 : 13 }]}
          >
            {(data?.step / 6).toFixed(0) * 100}%
          </ThemedText>
        </View>
      </TouchableOpacity>
    </ThemedView>
  );
}
