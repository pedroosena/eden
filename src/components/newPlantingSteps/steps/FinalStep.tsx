import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import colors from "../../../../constants/colors";
import ThemedText from "../../themedComponents/ThemedText";

import { FontAwesome5 } from "@expo/vector-icons";
import { useTheme } from "../../../contexts/ThemeContext";
export default function FinalStep({ choices, onBack, onNext }) {
  const { theme } = useTheme();
  const { plantingType, sustainable } = choices;

  return (
    <View style={styles.container}>
      <View style={[styles.header, { borderColor: theme.foreground }]}>
        <View style={styles.titleContainer}>
          <ThemedText type="title">Instruções</ThemedText>
          <View style={styles.nextButton}>
            <FontAwesome5 name="step-forward" size={10} color="#fff" />
          </View>
        </View>
      </View>

      <FinalText sustainable={sustainable} plantingType={plantingType} />

      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={[styles.button]} onPress={onBack}>
          <ThemedText color="#fff" type="text">
            Voltar
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button]} onPress={onNext}>
          <ThemedText style={{ color: "#fff" }} type="text">
            FInalizar
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

function FinalText({ sustainable, plantingType }) {
  if (sustainable) {
    if (plantingType === "seed") {
      return (
        <>
          <ThemedText style={{marginBottom: 15}}>
            Use sementeiras feitas de materiais sustentáveis, como rolos de
            papel higiênico ou bandejas biodegradáveis. Como fazer a sementeira
            em rolo de papel:
          </ThemedText>
          <ThemedText style={{marginBottom: 5}}>Corte o rolo de papel higiênico ao meio. </ThemedText>
          <ThemedText>
            Faça 3 a 4 furos pequenos no fundo para drenagem.{" "}
          </ThemedText>
          <ThemedText style={{marginBottom: 5}}>
            Preencha com terra orgânica ou substrato leve.{" "}
          </ThemedText >
          <ThemedText>Plante 1–2 sementes no centro.</ThemedText>
          <ThemedText style={{marginBottom: 5}}>
            Regue levemente e coloque em uma bandeja para apoio.{" "}
          </ThemedText>
          <ThemedText style={{marginBottom: 25}}>
            Mantenha em luz indireta e regue quando o substrato secar.
          </ThemedText>
        </>
      );
    } else {
      return (
        <ThemedText>
          A escolha do vaso sustentável é essencial para o crescimento da planta
          e para o meio ambiente. Como escolher o vaso: O diâmetro deve ser 2 a
          5 cm maior que o torrão (raiz + terra). Prefira vasos biodegradáveis:
          papel reciclado, fibra de coco, turfa. Deve ser profundo o suficiente
          para acomodar as raízes.
        </ThemedText>
      );
    }
  } else if (plantingType === "seed") {
    return (
      <ThemedText>
        Use um vaso pequeno ou bandeja de germinação, com cerca de 5 a 10 cm de
        diâmetro e furos de drenagem.
      </ThemedText>
    );
  } else {
    return (
      <ThemedText>
        O diâmetro do vaso deve ser cerca de 2 a 5 cm maior do que o torrão (
        raiz + terra) da muda, dessa forma a planta tem drenagem de água e
        aeração adequadas para sua nutrição, além de espaço para crescer. O vaso
        também deve ser profundo o suficiente para acomodar as raízes e seu
        crescimento.
      </ThemedText>
    );
  }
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
  buttonsContainer: {
    flexDirection: "row",
    gap: 20,
    alignItems: "center",
    marginTop: 20,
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
