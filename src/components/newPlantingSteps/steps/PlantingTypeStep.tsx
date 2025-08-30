import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import React from "react";
import colors from "../../../../constants/colors";
import ThemedText from "../../themedComponents/ThemedText";
import Icon from "../../../../assets/icons";

export default function PlantingTypeStep({ onSelect, onBack }) {
  return (
    <View style={{ justifyContent: "center", alignItems: "center" }}>
      <ThemedText type="title">?</ThemedText>

      <View style={styles.optionsContainer}>
        <TouchableOpacity
          style={styles.optionButtonContainer}
          onPress={() => onSelect("seed")}
        >
          <ThemedText type="title" style={{ color: "#fff" }}>
            Sementes
          </ThemedText>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.optionButtonContainer}
          onPress={() => onSelect("seedling")}
        >
          <ThemedText type="title" style={{ color: "#fff" }}>
            Muda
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
  optionsContainer: {
    flexDirection: "row",
    gap: 20,
    marginTop: 30,
    marginBottom: 20,
  },
  optionButtonContainer: {
    backgroundColor: colors.green,
    height: 100,
    width: 150,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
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
  },
  backButton: {
    backgroundColor: colors.green,
    flexDirection: "row",
    gap: 5,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    paddingVertical: 10,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    paddingHorizontal: 15,
  },
});
