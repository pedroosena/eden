import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import React, { useEffect, useState } from "react";
import colors from "../../../../constants/colors";
import ThemedText from "../../themedComponents/ThemedText";
import Icon from "../../../../assets/icons";

import { FontAwesome5 } from "@expo/vector-icons";
import { useTheme } from "../../../contexts/ThemeContext";
import { translateText } from "../../../../services/translateService";
export default function SoilStep({ data, onNext }) {
  const { theme } = useTheme();
  const [translatedSoil, setTranslatedSoil] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!data || data.soil.length <= 0) return;

    async function translateSoil() {
      setLoading(true);
      const translation = await translateText(
        data.soil,
        "EN",
        "PT",
        "It is a type of soil"
      );
      setTranslatedSoil(translation);
      setLoading(false);
    }

    translateSoil();
  }, [data]);

  function generateSoilText(soil: string[] | string | null) {
    if (!soil || (Array.isArray(soil) && soil.length === 0)) {
      return `${data.common_name} não tem nenhuma preferência para solo.`;
    }

    const soilList = Array.isArray(soil) ? soil : [soil];
    const formattedSoil =
      soilList.length > 1
        ? soilList.slice(0, -1).join(", ") + " e " + soilList.slice(-1)
        : soilList[0];

    return `${
      data.common_name
    } se desenvolve melhor com um solo ${formattedSoil.toLowerCase()}. Lembre-se disso na hora de plantar!`;
  }

  return (
    <View style={styles.container}>
      <View style={[styles.header, { borderColor: theme.foreground }]}>
        <View style={styles.titleContainer}>
          <ThemedText type="title">Solo</ThemedText>

          <View style={styles.nextButton}>
            <FontAwesome5 name="step-forward" size={10} color="#fff" />
          </View>
        </View>

        <ThemedText>{generateSoilText(translatedSoil)}</ThemedText>
      </View>

      {data.soil.length <= 0 && (
        <ThemedText>
          O solo ideal para a maioria das plantas é o chamado solo franco. Ele combina areia, silte e argila em equilíbrio, sendo macio, fácil de manusear e rico em matéria orgânica. Mantém boa umidade sem encharcar e oferece ótima drenagem, garantindo nutrientes e respiração saudável para as raízes e pode ser o ideal para {data.common_name!}.
        </ThemedText>
      )}

      <Image
        source={require("../../../../assets/images/soil.jpg")}
        style={styles.image}
      />

      <TouchableOpacity style={[styles.continueButton]} onPress={onNext}>
        <ThemedText style={{ color: "#fff" }} type="text">
          Proximo
        </ThemedText>
        <Icon name="arrowRight" height={20} width={20} />
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    paddingBottom: 50,
  },
  header: {
    paddingVertical: 20,
    marginBottom: 10,
    borderBottomWidth: 1,
  },
  titleContainer: {
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    marginBottom: 5,
  },
  nextButton: {
    backgroundColor: colors.green,
    height: 20,
    width: 20,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 10,
  },
  image: {
    height: 150,
    marginTop: 10,
    width: "100%",
    marginBottom: 10,
    borderRadius: 15,
  },
  continueButton: {
    backgroundColor: colors.green,
    flexDirection: "row",
    gap: 5,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    paddingVertical: 10,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    alignSelf: "flex-end",
    paddingHorizontal: 15,
    marginTop: 10,
  },
});
