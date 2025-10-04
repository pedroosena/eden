import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import React, { useEffect, useState } from "react";

import { StackActions, useNavigation } from "@react-navigation/native";

import perenual from "../../../services/api";
import { perenualKey } from "../../../services/api";

import ThemedView from "../../components/themedComponents/ThemedView";
import ThemedText from "../../components/themedComponents/ThemedText";

import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";
import colors from "../../../constants/colors";
import { supabase } from "../../lib/supabase";
import Icon from "../../../assets/icons";
import { QuizItem } from "../../components/quizItem/QuizItem";
import { savePlant, saveSuggestedPlant } from "../../../services/plantService";
import { useAuth } from "../../contexts/AuthContext";

export default function Quiz() {
  const { theme } = useTheme();
  const navigation = useNavigation();
  const { user } = useAuth();

  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<string | null>(
    null
  );

  const [loading, setLoading] = useState(false);

  const avaliableSpace = [
    {
      label: "Pequeno",
      description:
        "Espaços como vasos, floreiras, janelas e pequenas varandas.",
      value: "&indoor=1&sunlight=full_shade",
      color: colors.yellow,
    },
    {
      label: "Médio",
      description: "Varandas maiores, sacadas ou pequenos canteiros.",
      value: "&indoor=1&sunlight=sun-part_shade",
      color: colors.green,
    },
    {
      label: "Grande",
      description: "Espaços como quintais e terrenos amplos.",
      value: "&indoor=0",
      color: theme.brown,
    },
  ];

  const gardeningExperience = [
    {
      label: "Pouca ou nenhuma",
      value: "&hardiness=10-13",
      color: colors.yellow,
    },
    {
      label: "Tenho conhecimento moderado",
      value: "&hardiness=6-13",
      color: colors.green,
    },
    {
      label: "Sei tudo sobre horta!",
      value: "&hardiness=1-13",
      color: theme.brown,
    },
  ];

  function buildApiRequest() {
    if (selectedSpace === null || selectedExperience === null) {
      Alert.alert("Por favor, selecione todas as opções antes de enviar.");
      return "";
    }
    const request = selectedSpace + selectedExperience;
    return request;
  }

  async function onSubmit() {
    if (!selectedSpace || !selectedExperience) {
      Alert.alert("Selecione todas as opções antes de enviar.");
      return;
    }

    setLoading(true);
    const query = buildApiRequest();
    console.log(query);

    try {
      const response = await perenual.get(
        `v2/species-list?key=${perenualKey}${query}`
      );

      let plantList = ["626","861","1202","25","27","1147","26","19","20","30"]

      if (!response?.data?.data) {
        throw new Error("Nenhum resultado encontrado");
      } else {
        plantList = response.data.data.map((planta) => planta.id);
      }

      console.log("Lista: ", plantList);

      //embaralhando o array
      for (let i = plantList.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [plantList[i], plantList[j]] = [plantList[j], plantList[i]];
      }

      let limitedPlantsId = plantList.slice(0, 10).filter((id) => id <= 3000);
      
      if (limitedPlantsId.length === 0 ) limitedPlantsId = ["626","861","1202","25","27","1147","26","19","20","30"]

      console.log("Lista cortada: ", limitedPlantsId);

      //buscar detalhes e salvar planta
      for (const id of limitedPlantsId) {
        try {
          const detailResponse = await perenual.get(
            `v2/species/details/${id}`,
            { params: { key: perenualKey } }
          );

          const plantData = detailResponse.data;
          await savePlant(plantData);
        } catch (err) {
          console.error("Erro ao buscar detalhes da planta", err);
        }
      }

      await saveSuggestedPlant(user?.id, limitedPlantsId);
      navigation.dispatch(StackActions.replace("QuizResults"));
    } catch (err) {
      console.error("Erro ao buscar lista de plantas:", err);
      Alert.alert("Erro ao buscar plantas, tente novamente mais tarde.");
      navigation.dispatch(StackActions.replace("HomeTabs"));
    } finally {
      setLoading(false);
    }
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" color={theme.primary}>
        Quiz Inicial!
      </ThemedText>
      <ThemedText type="subtitle">
        Responda a esse quiz rápido para nos ajudar a descobrir o estilo da sua
        horta!
      </ThemedText>

      <View style={styles.form}>
        <View style={{ width: "100%", alignItems: "center" }}>
          <ThemedText color={theme.primary}>
            Como você classificaria o espaço que tem disponível?
          </ThemedText>

          <QuizItem
            options={avaliableSpace}
            selected={selectedSpace}
            onSelect={setSelectedSpace}
          ></QuizItem>
        </View>

        <View style={{ width: "100%", alignItems: "center" }}>
          <ThemedText
            style={[{ color: theme.primary, alignSelf: "flex-start" }]}
          >
            Qual sua experiência com o cultivo?
          </ThemedText>

          <QuizItem
            options={gardeningExperience}
            selected={selectedExperience}
            onSelect={setSelectedExperience}
          ></QuizItem>
        </View>

        <TouchableOpacity style={[styles.button]} onPress={onSubmit}>
          {!loading ? (
            <>
              <ThemedText style={{ color: "#fff" }} type="text">
                Enviar
              </ThemedText>
              <Icon name="arrowRight" height={20} width={20} />
            </>
          ) : (
            <ActivityIndicator size={20} color="#fff" />
          )}
        </TouchableOpacity>
      </View>
    </ThemedView>
  );
}
