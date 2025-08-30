import { View, Text, TouchableOpacity, Image } from "react-native";
import React from "react";
import styles from "./styles";
import ThemedText from "../themedComponents/ThemedText";
import ThemedView from "../themedComponents/ThemedView";
import { useTheme } from "../../contexts/ThemeContext";

export default function NewPlantItem({ data, onPress }) {
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={onPress}>
      <ThemedView type="foreground" style={styles.container}>
        <Image
          source={{ uri: data?.default_image?.original_url }}
          style={styles.image}
        />

        <View style={styles.infoContainer}>
          <ThemedText type="title" style={{ color: theme.primary, fontSize: 19, marginBottom: -8, }} >
            {data?.common_name}
          </ThemedText>
          <ThemedText type="text">{data?.scientific_name}</ThemedText>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}
