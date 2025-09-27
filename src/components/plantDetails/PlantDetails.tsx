import {
  View,
  Text,
  TouchableOpacity,
  Pressable,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";

import ThemedText from "../themedComponents/ThemedText";

import { useFocusEffect } from "@react-navigation/native";

import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import { translateText } from "../../../services/translateService";

import PlantInfo from "../plantInfo/PlantInfo";
import { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { Image } from "expo-image";
import { getPlant } from "../../../services/plantService";

export default function PlantDetails({ data, onPress, onClose, loading }) {
  const { theme } = useTheme();

  const [translated, setTranslated] = useState(null);
  const [plant, setPlant] = useState();

  useEffect(() => {
    async function fetchData() {
      const response = await getPlant(data.id);
      setPlant(response);
      console.log(response);

      const fieldsToTranslate = {
        watering_frequency: response?.watering_frequency,
        sunlight: response?.sunlight?.join(", "),
        pruning_month: response?.pruning_month?.join(", "),
        harvest_season: response?.harvest_season,
        harvest_method: response?.harvest_method,
        growth_rate: response?.growth_rate,
        soil: response?.soil,
      };

      const translatedFields: any = {};

      for (const [key, value] of Object.entries(fieldsToTranslate)) {
        if (value !== null && value !== undefined && value !== "") {
          try {
            const result = await translateText(value, "en", "pt");
            translatedFields[key] = result;
          } catch (err) {
            console.error(`Erro ao traduzir ${key}:`, err);
            translatedFields[key] = value; // fallback pro original
          }
        }
      }

      setTranslated(translatedFields);
    }
    fetchData();
  }, []);

  if (data == null /*|| !translated*/) {
    return <Text>carregando</Text>;
  }

  if (loading) {
    return (
      <View style={{ marginTop: 250 }}>
        <ActivityIndicator size="large" color={theme.primary} />
      </View>
    );
  }

  return (
    <View
      style={{
        width: "95%",
        alignSelf: "center",
      }}
    >
      <BottomSheetScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
        focusHook={useFocusEffect}
        nestedScrollEnabled
      >
        <View style={styles.header}>
          <Pressable onPress={onClose}>
            <Ionicons name="arrow-back" size={35} color={theme.primary} />
          </Pressable>
          <View style={styles.titleContainer}>
            <ThemedText type="title" style={styles.title}>
              {plant?.pt_name ? plant?.pt_name : data?.common_name}
            </ThemedText>
            <ThemedText type="text">{data?.scientific_name}</ThemedText>
          </View>
        </View>

        <Image
          source={{ uri: data?.default_image?.original_url || data?.image_url }}
          style={styles.image}
          placeholder={require("../../../assets/images/image_placeholder.png")}
          placeholderContentFit="cover"
          contentFit="cover"
          transition={1000}
        />

        <ThemedText
          type="text"
          style={{ textAlign: "justify", marginBottom: 10 }}
        >
          {plant?.pt_description ? plant?.pt_description : data?.description}
        </ThemedText>

        <ThemedText type="title">Detalhes</ThemedText>

        <PlantInfo
          title={"Rega"}
          info={translated?.watering_frequency || data?.watering_frequency}
        />
        <PlantInfo
          title={"Luz solar"}
          info={translated?.sunlight || data?.sunlight?.join(", ")}
        />
        <PlantInfo
          title={"Mês de poda"}
          info={translated?.pruning_month || data?.pruning_month?.join(", ")}
        />
        <PlantInfo title={"Quantidade de poda"} info={data?.pruning_count} />
        <PlantInfo title={"Flores"} info={String(data?.flowers)} />
        {data?.soil?.length > 0 && (
          <PlantInfo title={"Solo"} info={translated?.soil || data?.soil} />
        )}
        <PlantInfo title={"Frutas"} info={String(data?.fruits)} />
        <PlantInfo title={"Comestível"} info={String(data?.edible_fruit)} />
        <PlantInfo
          title={"Estação de colheita"}
          info={translated?.harvest_season || data?.harvest_season}
        />
        <PlantInfo
          title={"Método de colheita"}
          info={translated?.harvest_method || data?.harvest_method}
        />
        <PlantInfo
          title={"Taxa de crescimento"}
          info={translated?.growth_rate || data?.growth_rate}
        />
        <PlantInfo title={"Manutenção"} info={String(data?.maintenance)} />
        <PlantInfo title={"Medicinal"} info={String(data?.medicinal)} />
        <PlantInfo
          title={"venenoso para humanos"}
          info={data?.poisonous_to_humans}
        />
        <PlantInfo
          title={"venenoso para pets"}
          info={String(data?.poisonous_to_pets)}
        />
        <PlantInfo title={"Indoor"} info={String(data?.indoor)} />
      </BottomSheetScrollView>

      <View
        style={[styles.buttonContainer, { backgroundColor: theme.background }]}
      >
        <TouchableOpacity style={styles.startButtonContainer} onPress={onPress}>
          <ThemedText type="title" style={{ color: "#fff" }}>
            Iniciar trilha
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}
