import { View, Text, TouchableOpacity, ActivityIndicator } from "react-native";
import { Image } from "expo-image";
import React, { useEffect, useState } from "react";
import styles from "./styles";
import ThemedText from "../themedComponents/ThemedText";
import ThemedView from "../themedComponents/ThemedView";
import { useTheme } from "../../contexts/ThemeContext";

import { translateText } from "../../../services/translateService";


function NewPlantItem({ data, onPress, currentTheme }) {
  //const { theme } = useTheme();
  const theme = currentTheme;

  if (data.id > 3000) return;

  const [translatedName, setTranslatedName] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function translateName() {
      setLoading(true);
      const result = await translateText(data.common_name, "EN", "PT");
      setTranslatedName(result);
      setLoading(false);
    }

    if (!data.pt_name) {
      translateName();
    }
  }, []);

  if (loading) {
    return (
      <ThemedView
        type="foreground"
        style={[styles.loadingContainer, { backgroundColor: theme.foreground }]}
      >
        <ActivityIndicator size="large" color={theme.primary} />
      </ThemedView>
    );
  }

  return (
    <TouchableOpacity
      onPress={() => {
        data.id <= 3000 ? onPress() : null;
      }}
    >
      <ThemedView
        type="foreground"
        style={[styles.container, { backgroundColor: theme.foreground }]}
      >
        <Image
          source={{ uri: data?.default_image?.original_url ?? data?.image_url }}
          style={styles.image}
          placeholder={require("../../../assets/images/image_placeholder.png")}
          placeholderContentFit="cover"
          contentFit="cover"
          transition={1000}
        />

        <View style={styles.infoContainer}>
          <ThemedText
            numberOfLines={2}
            type="title"
            style={{ color: theme.primary, fontSize: 17, marginBottom: -5 }}
          >
            {data.pt_name ?? translatedName}
          </ThemedText>
          <ThemedText type="text" numberOfLines={1}>
            {data?.scientific_name}
          </ThemedText>
          <ThemedText type="text">
            {data.id > 3000 && "Indisponivel"}
          </ThemedText>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}



export default React.memo(NewPlantItem)