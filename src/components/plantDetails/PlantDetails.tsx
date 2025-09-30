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
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function PlantDetails({
  data,
  onPress,
  onClose,
  loading,
  theme,
}) {
  const insets = useSafeAreaInsets();
  const [translated, setTranslated] = useState(null);
  const [detailsLoading, setDetailLoading] = useState(false);

  useEffect(() => {
    if (!data || !data.id) {
      setTranslated(null);
      return;
    }
    setTranslated(null);

    async function translateDetails() {
      console.log("Iniciando tradução para ID:", data.id);
      setDetailLoading(true);

      const fieldsToTranslate = {
        watering_frequency: data?.watering_frequency,
        sunlight: data?.sunlight?.join(", "),
        pruning_month: data?.pruning_month?.join(", "),
        harvest_season: data?.harvest_season,
        harvest_method: data?.harvest_method,
        growth_rate: data?.growth_rate,
        soil: data?.soil,
        maintenance: data?.maintenance
      };

      const translatedFields = {};

      for (const [key, value] of Object.entries(fieldsToTranslate)) {
        if (data.id !== data?.id) break;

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
      setDetailLoading(false);
    }
    translateDetails();
  }, [data?.id]);

  if (data == null || data.id === undefined) {
    // O modal deve estar controlando o ActivityIndicator se os dados ainda não chegaram.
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
    <View>
      <BottomSheetScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 100 }}
        focusHook={useFocusEffect}
        nestedScrollEnabled
      >
        <View style={styles.header}>
          <Pressable onPress={onClose}>
            <Ionicons name="arrow-back" size={35} color={theme?.title} />
          </Pressable>
          <View style={styles.titleContainer}>
            <ThemedText type="title" style={styles.title} color={theme?.title}>
              {data?.pt_name ? data?.pt_name : data?.common_name}
            </ThemedText>
            <ThemedText type="text" color={theme.subTitle}>
              {data?.scientific_name}
            </ThemedText>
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
          style={{ textAlign: "justify", marginBottom: 30 }}
        >
          {data?.pt_description ? data?.pt_description : data?.description}
        </ThemedText>

        <ThemedText type="title" color={theme.title}>
          Detalhes
        </ThemedText>

        {detailsLoading ? (
          <ActivityIndicator size="large" color={theme.primary}  style={{marginTop: 50, marginBottom: 400}}/>
        ) : (
          <>
            <PlantInfo
              title={"Rega"}
              info={translated?.watering_frequency || data?.watering_frequency}
              theme={theme}
            />
            <PlantInfo
              title={"Luz solar"}
              info={translated?.sunlight || data?.sunlight?.join(", ")}
              theme={theme}
            />
            <PlantInfo
              title={"Mês de poda"}
              info={
                translated?.pruning_month || data?.pruning_month?.join(", ")
              }
              theme={theme}
            />
            <PlantInfo
              title={"Quantidade de poda"}
              info={data?.pruning_count}
              theme={theme}
            />
            <PlantInfo
              title={"Flores"}
              info={String(data?.flowers)}
              theme={theme}
            />
            {data?.soil?.length > 0 && (
              <PlantInfo
                title={"Solo"}
                info={translated?.soil || data?.soil}
                theme={theme}
              />
            )}
            <PlantInfo
              title={"Frutas"}
              info={String(data?.fruits)}
              theme={theme}
            />
            <PlantInfo
              title={"Comestível"}
              info={String(data?.edible_fruit)}
              theme={theme}
            />
            <PlantInfo
              title={"Estação de colheita"}
              theme={theme}
              info={translated?.harvest_season || data?.harvest_season}
            />
            <PlantInfo
              title={"Método de colheita"}
              info={translated?.harvest_method || data?.harvest_method}
              theme={theme}
            />
            <PlantInfo
              title={"Taxa de crescimento"}
              info={translated?.growth_rate || data?.growth_rate}
              theme={theme}
            />
            <PlantInfo
              title={"Manutenção"}
              info={translated?.maintenance || data?.maintenance}
              theme={theme}
            />
            <PlantInfo
              title={"Medicinal"}
              info={String(data?.medicinal)}
              theme={theme}
            />
            <PlantInfo
              title={"venenoso para humanos?"}
              info={data?.poisonous_to_humans}
              theme={theme}
            />
            <PlantInfo
              title={"venenoso para pets?"}
              info={String(data?.poisonous_to_pets)}
              theme={theme}
            />
            <PlantInfo
              title={"Interna"}
              info={String(data?.indoor)}
              theme={theme}
            />
          </>
        )}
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
