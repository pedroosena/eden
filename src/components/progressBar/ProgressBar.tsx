import React from "react";
import { View, StyleSheet } from "react-native";
import ThemedText from "../themedComponents/ThemedText";

const ProgressBar = ({ progress, color }) => {
  return (
    <View style={styles.container}>
      <View style={[styles.bar, { width: `${progress}%`, backgroundColor: color }]} />
      <ThemedText style={styles.progressText}>{`${progress}% lido`}</ThemedText>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    height: 10,
    borderRadius: 5,
    backgroundColor: "#D9D9D9", // Cor do fundo da barra de progresso
    overflow: "hidden", // Garante que a barra interna não ultrapasse as bordas
    marginTop: 10,
    flexDirection: "row",
    alignItems: "center",
  },
  bar: {
    height: "100%",
    borderRadius: 5,
  },
  progressText: {
    fontSize: 10,
    position: "absolute", // Posiciona o texto em cima da barra
    right: 5,
    color: "#414141", // Cor do texto
  },
});

export default ProgressBar;