import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { FontAwesome5 } from "@expo/vector-icons";
import { useTheme } from "../../contexts/ThemeContext";
import PointedBorder from "../pointedBorder";

const PlantItem = ({ data }) => {
  const { theme } = useTheme();

  // Função para determinar as cores do card com base no nome da planta
  const getColors = (name) => {
    switch (name.toLowerCase()) {
      case "cacto":
        return {
          backgroundColor: "#607D6A", // Verde claro
          textColor: "#FFFFFF",
          borderColor: "#607D6A", // Borda verde mais escura
        };
      case "lavanda":
        return {
          backgroundColor: "#9BAA58", // Roxo claro
          textColor: "#FFFFFF",
          borderColor: "#9BAA58", // Borda roxa mais escura
        };
      case "tomate":
        return {
          backgroundColor: "#7C6956", // Marrom/terra
          textColor: "#FFFFFF",
          borderColor: "#7C6956", // Borda marrom mais escura
        };
      default:
        return {
          backgroundColor: theme.background,
          textColor: theme.title,
          borderColor: theme.border,
        };
    }
  };

  const colors = getColors(data.name);

  return (
    <View style={[styles.container, { backgroundColor: colors.backgroundColor }]}>
      {/* Ícone da planta (opcional) */}
      {/* <FontAwesome5 name="seedling" size={30} color={colors.textColor} /> */}
       <PointedBorder color={colors.borderColor} />
      <View>
        <Text style={[styles.title, { color: colors.textColor }]}>{data.name}</Text>
        <Text style={[styles.subtitle, { color: colors.textColor }]}>{data.subtitle}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 140, // Largura fixa do card
    height: 80, // Altura fixa do card
    borderTopLeftRadius: 20, // Borda superior esquerda arredondada
    borderTopRightRadius: 0, // Borda superior direita reta
    borderBottomLeftRadius: 0, // Borda inferior esquerda reta
    borderBottomRightRadius: 35,
    justifyContent: "center", // Centraliza o conteúdo verticalmente
    padding: 15,
    marginRight: 10, // Espaçamento entre os cards
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 10,
     position: 'relative', // Importante para posicionar o SVG
    overflow: 'visible',
  },
  title: {
    fontFamily: "Lexend-Bold",
    fontSize: 16,
    marginBottom: 5,
  },
  subtitle: {
    fontFamily: "Lexend-Regular",
    fontSize: 12,
  },
});

export default PlantItem;