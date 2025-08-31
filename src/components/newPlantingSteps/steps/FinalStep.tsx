import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import colors from "../../../../constants/colors";
import ThemedText from "../../themedComponents/ThemedText";

import { FontAwesome5 } from "@expo/vector-icons"
import { useTheme } from "../../../contexts/ThemeContext";
export default function FinalStep({ choices, onBack, onNext }) {
  const { theme } = useTheme();
  const { plantingType, location } = choices;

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

      {plantingType == "seed" ? (
        <ThemedText>
          Use um vaso pequeno ou bandeja de germinação, com cerca de 5 a 10 cm
          de diâmetro e furos de drenagem.
        </ThemedText>
      ) : (
        <ThemedText>
          O diâmetro do vaso deve ser cerca de 2 a 5 cm maior do que o torrão (
          raiz + terra) da muda, dessa forma a planta tem drenagem de água e
          aeração adequadas para sua nutrição, além de espaço para crescer. O
          vaso também deve ser profundo o suficiente para acomodar as raízes e
          seu crescimento.
        </ThemedText>
      )}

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
