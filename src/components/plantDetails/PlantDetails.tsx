import { View, Text, TouchableOpacity, Pressable } from "react-native";
import React, { useEffect, useState } from "react";

import { ScrollView } from "react-native-gesture-handler";

import ThemedText from "../themedComponents/ThemedText";
import ThemedView from "../themedComponents/ThemedView";

import { useFocusEffect } from "@react-navigation/native";

import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";
import { EvilIcons } from "@expo/vector-icons";
import { translateText } from "../../../services/translateService";

import { supabase } from "../../lib/supabase";
import { useAuth } from "../../contexts/AuthContext";
import PlantInfo from "../plantInfo/PlantInfo";
import { BottomSheetScrollView } from "@gorhom/bottom-sheet";
import { Image } from "expo-image";
import { getPlant } from "../../../services/plantService";

export default function PlantDetails({ data, onPress, onClose }) {
  const { theme } = useTheme();

  const [translated, setTranslated] = useState(null);

useEffect(() => {
  if (!data) return;

  async function translateAll() {
    // monta o array de campos para tradução, ignorando undefined/null

    // traduz todos de uma vez
    //const translations = await translateText(fieldsToTranslate, "EN", "PT");



    //setTranslated(translatedObj);
  }
  console.log(data)
  translateAll();
}, [data]);


  if (data == null /*|| !translated*/) {
    return <Text>carregando</Text>;
  }

  return (
    <View>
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
              {data.pt_name ? data.pt_name : data?.common_name}
            </ThemedText>
            <ThemedText type="text">{data?.scientific_name}</ThemedText>
          </View>
        </View>

        <Image
          source={{ uri: data?.default_image?.original_url || data?.image_url}}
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
          {data.pt_description ? data.pt_description : data?.description}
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
        {data?.soil?.length > 0 && (<PlantInfo title={"Solo"} info={data?.soil} />) }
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
