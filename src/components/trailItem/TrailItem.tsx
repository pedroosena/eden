import { View, Text, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";
import * as Progress from "react-native-progress";

import ThemedView from "../themedComponents/ThemedView";
import ThemedText from "../themedComponents/ThemedText";

import styles from "./styles";

import { useTheme } from "../../contexts/ThemeContext";
import { getPlant } from "../../../services/plantService";
import colors from "../../../constants/colors";

function TrailItem({ data, horizontal, onPress }) {
  const { theme } = useTheme();
  const [plant, setPlant] = useState([]);

  const getColor = () => {
    if (data?.sustainable == true) {
      return theme.brown;
    } else if (data?.medicinal == true) {
      return colors.yellow;
    } else {
      return theme.primary;
    }
  };

  useEffect(() => {
    async function fetchTrailDetals() {
      const result = await getPlant(data.plant_id);
      setPlant(result);
    }

    fetchTrailDetals();
  }, []);

  return (
    <TouchableOpacity onPress={onPress}>
      
      <ThemedView
        type="foreground"
        style={
          horizontal ? styles.horizontalContainer : styles.verticalContainer
        }
      >
        <ThemedText
          type={horizontal ? "text" : "subtitle"}
          style={{ color: getColor() }}
          numberOfLines={1}
        >
          {plant?.pt_name ? plant?.pt_name : plant?.common_name}
        </ThemedText>
        <ThemedText
          type="text"
          style={[styles.description, { color: getColor() }]}
          numberOfLines={1}
        >
          {plant?.scientific_name}
        </ThemedText>

        <View style={styles.progressContainer}>
          <Progress.Bar
            style={styles.progress}
            progress={data?.step / 6}
            color={getColor()}
            unfilledColor={theme.subitle}
            borderWidth={0}
            height={horizontal ? 8 : 10}
            width={null}
          />
          <ThemedText
            type="text"
            style={[
              styles.description,
              { fontSize: horizontal ? 10 : 13, color: getColor() },
            ]}
          >
            {(data?.step / 6).toFixed(2) * 100}%
          </ThemedText>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}

export default React.memo(TrailItem);
