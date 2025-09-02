import { View, Text, TouchableOpacity, Pressable, Image } from "react-native";
import React, { useEffect, useState } from "react";

import { ScrollView } from "react-native-gesture-handler";

import ThemedText from "../../themedComponents/ThemedText";
import ThemedView from "../../themedComponents/ThemedView";

import { useFocusEffect } from "@react-navigation/native";

import styles from "./styles";
import { useTheme } from "../../../contexts/ThemeContext";
import { EvilIcons } from "@expo/vector-icons";
import { translateText } from "../../../../services/translateService";

import { supabase } from "../../../lib/supabase";
import { useAuth } from "../../../contexts/AuthContext";
import PlantInfo from "../../plantInfo/PlantInfo";
import { BottomSheetScrollView } from "@gorhom/bottom-sheet";

export default function PlantDetails({ data, onPress, onClose }) {
  const { theme } = useTheme();

  const [translated, setTranslated] = useState(null);

  /*useEffect(() => {
    if (!data) return;

    async function translateAll() {
      const fields = [
        data.common_name,
        data.description,
        data.care_level,
        data.watering,
        data.sunlight,
        data.pruning_month?.join(", "),
        data.soil,
        data.flowering_season,
      ];

      // traduz todos de uma vez
      //const translations = await translateText(fields, "EN", "PT");

      // remonta o objeto traduzido
      setTranslated({
        common_name: translations[0],
        description: translations[1],
        care_level: translations[2],
        watering: translations[3],
        sunlight: translations[4],
        pruning_month: translations[5],
        soil: translations[6],
        flowering_season: translations[7],
      });
    }

    translateAll();
  }, [data]);*/

  if (data == null /*|| !translated*/) {
    return <Text>carregando</Text>;
  }

  return (
    <View style={{ 
  width: "90%",  alignSelf: "center",  }}>
      <BottomSheetScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
        focusHook={useFocusEffect}
        nestedScrollEnabled
      >
        <View style={styles.header}>
          <Pressable onPress={onClose}>
            <EvilIcons name="arrow-left" size={45} />
          </Pressable>
          <View style={styles.titleContainer}>
            <ThemedText type="title" style={styles.title}>
              {data?.common_name}
            </ThemedText>
            <ThemedText type="text">{data?.scientific_name}</ThemedText>
          </View>
        </View>

        <Image
          source={{ uri: data?.default_image?.original_url }}
          style={styles.image}
        />
        <ThemedText
          type="text"
          style={{ textAlign: "justify", marginBottom: 10 }}
        >
          {data?.description}
        </ThemedText>

        <ThemedText type="title">Detalhes</ThemedText>

        <PlantInfo title={"Rega"} info={data?.watering} />
        <PlantInfo title={"Luz solar"} info={data?.sunlight?.join(", ")} />
        <PlantInfo
          title={"Mês de poda"}
          info={data?.pruning_month?.join(", ")}
        />
        <PlantInfo
          title={"Quantidade de poda"}
          info={data?.pruning_count?.amount}
        />
        <PlantInfo title={"Flores"} info={String(data?.flowers)} />
        <PlantInfo title={"SOlo"} info={data?.soil} />
        <PlantInfo title={"Frutas"} info={String(data?.fruits)} />
        <PlantInfo title={"Comestível"} info={String(data?.edible_fruit)} />
        <PlantInfo
          title={"Estação de colheita"}
          info={String(data?.harvest_season)}
        />
        <PlantInfo
          title={"Método de colheita"}
          info={String(data?.harvest_method)}
        />
        <PlantInfo
          title={"Taxa de crescimento"}
          info={String(data?.growth_rate)}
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
