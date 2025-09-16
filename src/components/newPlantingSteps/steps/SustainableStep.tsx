import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import colors from "../../../../constants/colors";
import ThemedText from "../../themedComponents/ThemedText";
import Icon from "../../../../assets/icons";

import { FontAwesome5 } from "@expo/vector-icons";
import { useTheme } from "../../../contexts/ThemeContext";

export default function SustainableStep({ onSelect, onBack }) {
  const { theme } = useTheme();

  return (
    <View style={{}}>
      <View style={[styles.header, { borderColor: theme.foreground }]}>
        <View style={styles.titleContainer}>
          <ThemedText type="title">Sustentabilidade</ThemedText>

          <View style={styles.nextButton}>
            <FontAwesome5 name="step-forward" size={10} color="#fff" />
          </View>
        </View>
      </View>

      <ThemedText>
        Você gostaria de tornar esse plantio mais saudavel?
      </ThemedText>

      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={styles.optionButtonContainer}
          onPress={() => onSelect(true)}
        >
          <ThemedText color="#fff">Sim</ThemedText>
          <ThemedText type="text" style={styles.buttonSubtitle}>
            Lorem ipsum dolor sit amet
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.optionButtonContainer,
            { backgroundColor: colors.brown },
          ]}
          onPress={() => onSelect(false)}
        >
          <ThemedText color="#fff">Não</ThemedText>
          <ThemedText type="text" style={styles.buttonSubtitle}>
            Lorem ipsum dolor sit amet
          </ThemedText>
        </TouchableOpacity>
      </View>

      <TouchableOpacity style={[styles.backButton]} onPress={onBack}>
        <ThemedText style={{ color: "#fff" }} type="text">
          Voltar
        </ThemedText>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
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
  optionsContainer: {
    flexDirection: "row",
    marginTop: 30,
    marginBottom: 20,
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    gap: 10,
  },
  optionButtonContainer: {
    backgroundColor: colors.green,
    height: 100,
    width: "49%",
    justifyContent: "center",
    padding: 10,
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  buttonSubtitle: {
    fontSize: 10,
    color: "#fff",
    fontFamily: "Lexend-Regular",
  },
  backButton: {
    backgroundColor: colors.green,
    width: 100,
    paddingVertical: 10,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    paddingHorizontal: 15,
  },
});
