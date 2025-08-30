import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";

import { useNavigation } from "@react-navigation/native";

import ThemedView from "../../components/themedComponents/ThemedView";
import ThemedText from "../../components/themedComponents/ThemedText";

import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";
import colors from "../../../constants/colors";
import { supabase } from "../../lib/supabase";
import Icon from "../../../assets/icons";
import { QuizItem } from "../../components/quizItem/QuizItem";

export default function SignUp() {
  const { theme } = useTheme();
  const navigation = useNavigation();

  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null);

  const [apiRequest, setApiRequest] = useState("");
  const [sugestionPlants, setSugestionPlants] = useState([]);
  const [loading, setLoading] = useState(false);

  const avaliableSpace = {
      "title": ['Pequeno', 'Médio', 'Grande'],
      "subtitle": ['Espaços como vasos, floreiras, janelas e pequenas varandas.', 'Varandas maiores, sacadas ou pequenos canteiros.', 'Espaços como quintais e terrenos amplos.'],
      "color": [colors.yellow, colors.green, colors.brown],
      "apiValue":['&indoor=1&sunlight=full_shade', '&indoor=1&sunlight=sun-part_shade', '&indoor=0'],
    };

  const gardeningExperience = {
      "title": ['Pouca ou nenhuma', 'Tenho conhecimento moderado', 'Sei tudo sobre horta!'],
      "color": [colors.yellow, colors.green, colors.brown],
      "apiValue":['&hardiness=10-13', '&hardiness=6-13', '&hardiness=1-13'],
    };


  function buildApiRequest() {
    if (selectedSpace === null || selectedExperience === null) {
      Alert.alert("Por favor, selecione todas as opções antes de enviar.");
      return "";
    }

    const spaceIndex = avaliableSpace.title.indexOf(selectedSpace);
    const experienceIndex = gardeningExperience.title.indexOf(selectedExperience);
  
    const request =
      avaliableSpace.apiValue[spaceIndex] +
      gardeningExperience.apiValue[experienceIndex];

    return request;
  }

  async function onSubmit() {
      if (!selectedSpace || !selectedExperience) {
        Alert.alert("Selecione todas as opções antes de enviar.");
        return;
      }

      setLoading(true);

      try {
        const query = buildApiRequest();

        const response = await fetch(`https://perenual.com/api/v2/species-list?key=${api_key}${query}`);
        const data = await response.json();

        setSugestionPlants(data); // salva o retorno
        console.log("Plantas sugeridas:", data);

        // aqui você pode navegar para outra tela, se quiser:
        // navigation.navigate("PlantSuggestions", { plants: data });

      } catch (error) {
        console.error(error);
        Alert.alert("Erro ao buscar plantas, tente novamente.");
      } finally {
        setLoading(false);
      }
    }


  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={[{ color: theme.primary }]}>
        Quiz Inicial!
      </ThemedText>
      <ThemedText type="subtitle">Responda a esse quiz rápido para nos ajudar a descobrir o estilo da sua horta!</ThemedText>

      <View style={styles.form}>
        <View style={{ width: "100%" }}>
          <ThemedText style={[{ color: theme.primary }]}>Como você classificaria o espaço que tem disponível?</ThemedText>

           <QuizItem
                   optionsDict={avaliableSpace}
                   selected={selectedSpace}
                   onSelect={setSelectedSpace}></QuizItem>

        </View>

        <View style={{ width: "100%" }}>
          <ThemedText style={[{ color: theme.primary }]}>Qual sua experiência com a horta?</ThemedText>
             
            <QuizItem
              optionsDict={gardeningExperience}
              selected={selectedExperience}
              onSelect={setSelectedExperience}></QuizItem>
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
