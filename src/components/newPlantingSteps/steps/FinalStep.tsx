import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import colors from "../../../../constants/colors";
import ThemedText from "../../themedComponents/ThemedText";
import Icon from "../../../../assets/icons";

export default function FinalStep({ data, choices, onBack, onNext }) {
  const { plantingType, location } = choices;

  return (
    <View style={{ justifyContent: "center", alignItems: "center" }}>
      {plantingType == "seed" ? (
        <ThemedText style={styles.text}>
          Use um vaso pequeno ou bandeja de germinação, com cerca de 5 a 10 cm
          de diâmetro e furos de drenagem.
        </ThemedText>
      ) : (
        <ThemedText style={styles.text}>
          O diâmetro do vaso deve ser cerca de 2 a 5 cm maior do que o torrão (
          raiz + terra) da muda, dessa forma a planta tem drenagem de água e
          aeração adequadas para sua nutrição, além de espaço para crescer. O
          vaso também deve ser profundo o suficiente para acomodar as raízes e
          seu crescimento.
        </ThemedText>
      )}
      <View style={styles.buttonsContainer}>
        <TouchableOpacity style={[styles.button]} onPress={onBack}>
          <ThemedText style={{ color: "#fff" }} type="text">
            Voltar
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity style={[styles.button]} onPress={onNext}>
          <ThemedText style={{ color: "#fff" }} type="text">
            Proximo
          </ThemedText>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  text: {
    textAlign: "center",
    marginBottom: 20,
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
