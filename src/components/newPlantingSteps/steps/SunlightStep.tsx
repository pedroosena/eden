import { View, Text, StyleSheet, TouchableOpacity, Image, ActivityIndicator } from "react-native";
import React, { useEffect, useState } from "react";
import ThemedText from "../../themedComponents/ThemedText";
import Icon from "../../../../assets/icons";
import { useTheme } from "../../../contexts/ThemeContext";
import colors from "../../../../constants/colors";
import { FontAwesome5 } from "@expo/vector-icons";
import { translateText } from "../../../../services/translateService";

export default function SunlightStep({ data, onNext, onBack }) {
  const { theme } = useTheme();
  const [translatedSunlight, setTranslatedSunlight] = useState();
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!data) return;
    
    async function translateSunlight() {
      setLoading(true);
      const translation = await translateText(data.sunlight[0], "EN", "PT");
      setTranslatedSunlight(translation);
      setLoading(false)
    }

    translateSunlight();
    
  }, [data]);

  const sunlightData = {
    "full sun": {
      description:
        "Isso significa que ela precisa de luz solar direta por pelo menos 6 horas por dia. O lugar perfeito para ela são jardins e varandas!",
      image: require("../../../../assets/images/full_sun.png"),
    },
    "part shade": {
      description:
        "Isso significa que ela precisa de luz solar filtrada OU sol direto por 3 a 6 horas por dia, com preferência em horários de sol mais fraco, como pela manhã ou ao fim da tarde. O lugar perfeito para ela são sacadas com cobertura parcial, ambientes próximos a janelas bem iluminadas!",
      image: require("../../../../assets/images/part_shade.png"),
    },
    "full shade": {
      description:
        "Isso significa que ela precisa apenas de luz solar filtrada ou artificial. O lugar perfeito para ela são ambientes internos com pouca luz natural.",
      image: require("../../../../assets/images/full_shade.png"),
    },
    "sun-part shade": {
      description:
        "Isso significa que ela pode crescer tanto em sol pleno (luz solar direta por pelo menos 6 horas) quanto em meia-sombra (luz solar filtrada ou sol direto por 3 a 6 horas). Vai bem em jardins ensolarados, varandas ou locais que recebem sol em parte do dia.",
      image: require("../../../../assets/images/sun_part_shade.png"),
    },
  };

  const sunlight = data.sunlight[0]?.toLowerCase();

  if (loading) {
    return (
      <View style={[styles.container, {height: 200, alignItems: "center"}]}>
        <ActivityIndicator size={30} color={theme.primary} />
      </View>
    )
  }


  return (
    <View style={styles.container}>
      <View style={[styles.header, { borderColor: theme.foreground }]}>
        <View style={styles.titleContainer}>
          <ThemedText type="title">Luz solar</ThemedText>

          <View style={styles.nextButton}>
            <FontAwesome5 name="step-forward" size={10} color="#fff" />
          </View>
        </View>

        <ThemedText>
          O tipo de sombra ideal para a sua planta é{" "}
          <ThemedText style={{ color: colors.green }}>{translatedSunlight}!</ThemedText>
        </ThemedText>
      </View>

      <ThemedText style={styles.text}>
        {sunlightData[sunlight]?.description}
      </ThemedText>

      <Image source={sunlightData[sunlight]?.image} style={styles.image} />

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={[styles.button]} onPress={onBack}>
          <ThemedText style={{ color: "#fff" }} type="text">
            Voltar
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button]} onPress={onNext}>
          <ThemedText style={{ color: "#fff" }} type="text">
            Próximo
          </ThemedText>
        </TouchableOpacity>
      </View>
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
  buttonsContainer: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
  },
  button: {
    backgroundColor: colors.green,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    width: 100,
  },
});
