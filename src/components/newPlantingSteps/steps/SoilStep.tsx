import { View, Text, StyleSheet, TouchableOpacity, Image } from "react-native";
import React from "react";
import colors from "../../../../constants/colors";
import ThemedText from "../../themedComponents/ThemedText";
import Icon from "../../../../assets/icons";

import { FontAwesome5 } from "@expo/vector-icons";
import { useTheme } from "../../../contexts/ThemeContext";
export default function SoilStep({ data, onNext }) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>

      <View style={[styles.header, {borderColor: theme.foreground}]}>
        <View style={styles.titleContainer}>
          <ThemedText type="title">Solo</ThemedText>

          <View style={styles.nextButton}>
            <FontAwesome5 name="step-forward" size={10} color="#fff" />
          </View>
        </View>

        <ThemedText>
          O tipo ideal de solo para {data.common_name} é {data.soil}
        </ThemedText>
      </View>

      <ThemedText>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Molestias aut
        minus, quaerat minima adipisci asperiores beatae sed aliquam placeat,
        magnam sapiente est. Rerum culpa possimus numquam labore? Aliquid, vel
        ipsa.
      </ThemedText>

      <Image source={require("../../../../assets/images/image_placeholder.png")} style={styles.image}/>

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
