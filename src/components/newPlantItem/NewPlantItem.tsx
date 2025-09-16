import { View, Text, TouchableOpacity } from "react-native";
import { Image } from "expo-image"
import React from "react";
import styles from "./styles";
import ThemedText from "../themedComponents/ThemedText";
import ThemedView from "../themedComponents/ThemedView";
import { useTheme } from "../../contexts/ThemeContext";

export default function NewPlantItem({ data, onPress }) {
  const blurhash =
  '|rF?hV%2WCj[ayj[a|j[az_NaeWBj@ayfRayfQfQM{M|azj[azf6fQfQfQIpWXofj[ayj[j[fQayWCoeoeaya}j[ayfQa{oLj?j[WVj[ayayj[fQoff7azayj[ayj[j[ayofayayayj[fQj[ayayj[ayfjj[j[ayjuayj[';
  const { theme } = useTheme();
  return (
    <TouchableOpacity onPress={() => {data.id <= 3000 ? onPress() : null}}>
      <ThemedView type="foreground" style={styles.container}>
        <Image
          source={{ uri: data?.default_image?.original_url ?? data?.image_url }}
          style={styles.image}
          placeholder={require("../../../assets/images/image_placeholder.png")}
          placeholderContentFit="cover"
          contentFit="cover"
          transition={1000}
        />

        <View style={styles.infoContainer}>
          <ThemedText type="title" style={{ color: theme.primary, fontSize: 19, marginBottom: -5, }} >
            {data?.common_name}
          </ThemedText>
          <ThemedText type="text">{data?.scientific_name}</ThemedText>
          <ThemedText type="text">{data.id > 3000 && "Indisponivel"}</ThemedText>
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
}
