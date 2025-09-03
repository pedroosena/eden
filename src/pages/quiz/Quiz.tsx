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
      color: colors.brown,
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
      color: colors.brown,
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

      if (!response?.data?.data) {
        throw new Error("Nenhum resultado encontrado");
      }

      const lista = response.data.data;

      for (const planta of lista) {
        try {
          const detailResponse = await perenual
            .get(`v2/species/details/${planta.id}`, {
              params: {
                key: perenualKey,
              },
            })
            .catch((err) => {
              console.log("Erro ao buscar detalhes da planta", err);
            });

          const plantData = detailResponse.data;

          await savePlant(plantData);
          await saveSuggestedPlant(user?.id, planta.id);
        } catch (err) {
          console.error(`Erro ao buscar detalhes da planta ${planta.id}:`, err);
        }
      }
    } catch (err) {
      console.error("Erro ao buscar lista de plantas:", err);
      Alert.alert("Erro ao buscar plantas, tente novamente mais tarde.");
      
    } finally {
      setLoading(false);
      navigation.dispatch(StackActions.replace("HomeTabs"));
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
