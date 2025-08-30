import React, { useState } from "react";
import { View, ScrollView, Text } from "react-native";
import { QuizItem} from "../../components/quizItem/QuizItem";

export default function QuizScreen() {
  const [selectedSpace, setSelectedSpace] = useState<string | null>(null);
  const [selectedExperience, setSelectedExperience] = useState<string | null>(null);

    const avaliableSpace = {
    title: ["Pequeno", "Médio", "Grande"],
    subtitle: [
      "Espaços como vasos, floreiras, janelas e pequenas varandas.",
      "Varandas maiores, sacadas ou pequenos canteiros.",
      "Espaços como quintais e terrenos amplos.",
    ],
    color: ["#f9e79f", "#82e0aa", "#d2b48c"], // cores exemplo
    apiValue: [
      "&indoor=1&sunlight=full_shade",
      "&indoor=1&sunlight=sun-part_shade",
      "&indoor=0",
    ],
  };

const gardeningExperience = {
  title: ["Pouca ou nenhuma", "Tenho conhecimento moderado", "Sei tudo sobre horta!"],
  color: ["#f9e79f", "#82e0aa", "#d2b48c"],
  apiValue: ["&hardiness=10-13", "&hardiness=6-13", "&hardiness=1-13"],
};


  return (
    <ScrollView style={{ flex: 1, padding: 20 }}>
      <Text style={{ fontSize: 20, fontWeight: "bold", marginBottom: 16 }}>
        Quiz Inicial!
      </Text>
      <Text style={{ marginBottom: 24 }}>
        Responda a esse quiz rápido para a gente descobrir o estilo da sua horta!
      </Text>

      

    </ScrollView>
  );
}
