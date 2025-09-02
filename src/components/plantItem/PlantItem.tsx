// import React from "react";
// import { View, Text, StyleSheet } from "react-native";
// import { FontAwesome5 } from "@expo/vector-icons";
// import { useTheme } from "../../contexts/ThemeContext";

// const PlantItem = ({ data }) => {
//   const { theme } = useTheme();

//   // Função para determinar as cores do card com base no nome da planta
//   const getColors = (name) => {
//     switch (name.toLowerCase()) {
//       case "cacto":
//         return {
//           backgroundColor: "#607D6A", // Verde claro
//           textColor: "#FFFFFF",
//           borderColor: "#607D6A", // Borda verde mais escura
//         };
//       case "lavanda":
//         return {
//           backgroundColor: "#9BAA58", // Roxo claro
//           textColor: "#FFFFFF",
//           borderColor: "#9BAA58", // Borda roxa mais escura
//         };
//       case "tomate":
//         return {
//           backgroundColor: "#7C6956", // Marrom/terra
//           textColor: "#FFFFFF",
//           borderColor: "#7C6956", // Borda marrom mais escura
//         };
//       default:
//         return {
//           backgroundColor: theme.background,
//           textColor: theme.title,
//           borderColor: theme.border,
//         };
//     }
//   };

//   const colors = getColors(data.name);

//   return (
//     <View style={[styles.container, { backgroundColor: colors.backgroundColor }]}>
//       {/* Ícone da planta (opcional) */}
//       {/* <FontAwesome5 name="seedling" size={30} color={colors.textColor} /> */}
//       <View>
//         <Text style={[styles.title, { color: colors.textColor }]}>{data.name}</Text>
//         <Text style={[styles.subtitle, { color: colors.textColor }]}>{data.subtitle}</Text>
//       </View>
//     </View>
//   );
// };

// const styles = StyleSheet.create({
//   container: {
//     width: 140, // Largura fixa do card
//     height: 80, // Altura fixa do card
//     borderTopLeftRadius: 20, // Borda superior esquerda arredondada
//     borderTopRightRadius: 0, // Borda superior direita reta
//     borderBottomLeftRadius: 0, // Borda inferior esquerda reta
//     borderBottomRightRadius: 35,
//     justifyContent: "center", // Centraliza o conteúdo verticalmente
//     padding: 15,
//     marginRight: 10, // Espaçamento entre os cards
//     shadowColor: "#000",
//     shadowOffset: {
//       width: 0,
//       height: 2,
//     },
//     shadowOpacity: 0.25,
//     shadowRadius: 3.84,
//     elevation: 5,
//     marginBottom: 10,
//      position: 'relative', // Importante para posicionar o SVG
//     overflow: 'visible',
//   },
//   title: {
//     fontFamily: "Lexend-Bold",
//     fontSize: 16,
//     marginBottom: 5,
//   },
//   subtitle: {
//     fontFamily: "Lexend-Regular",
//     fontSize: 12,
//   },
// });

// export default PlantItem;


import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";

const PlantItem = ({ data, index = 0 }) => { // índice padrão 0
  const { theme } = useTheme();

  // Sequência de cores para os cards
  const colorSequence = [
    { background: "#607D6A", text: "#FFFFFF", border: "#607D6A" }, // Verde
    { background: "#9BAA58", text: "#ffffffff", border: "#9BAA58" }, // Amarelo
    { background: "#7C6956", text: "#FFFFFF", border: "#7C6956" }, // Marrom
  ];

  // Seleciona a cor baseado no índice, com loop
  const colors = colorSequence[index % colorSequence.length] || {
    background: theme.background,
    text: theme.title,
    border: theme.border,
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <View>
        <Text style={[styles.title, { color: colors.text }]}>{data.name}</Text>
        <Text style={[styles.subtitle, { color: colors.text }]}>{data.subtitle}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: 140,
    height: 80,
    borderTopLeftRadius: 20,
    borderTopRightRadius: 0,
    borderBottomLeftRadius: 0,
    borderBottomRightRadius: 35,
    justifyContent: "center",
    padding: 15,
    marginRight: 10,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
    marginBottom: 30,
    position: "relative",
    overflow: "visible",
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
