import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ThemedText from "../themedComponents/ThemedText";
import ProgressBar from "../progressBar/ProgressBar";

const ArticleItem = ({ data }) => {
  // Ajustes de estilo para a "badge" e a cor do texto para combinar com a imagem
  const typeBadgeBackgroundColor = "#EDEDED"; // Cor de fundo da "badge" (verde escuro)
  const titleColor = "#254D33"; // Cor do título (verde escuro)
  const subtitleColor = "#607D6A"; // Cor do subtítulo (verde mais claro)
  const progressBarColor = "#50704D"; // Cor da barra de progresso

  return (
    <View style={styles.container}>
      {/* Header com o título e a badge lado a lado */}
      <View style={styles.header}>
        <ThemedText type="subtitle" style={[styles.title, { color: titleColor }]}>
          {data.title}
        </ThemedText> 
        {/* Badge de tipo de artigo, agora alinhada no canto superior direito */}
           <View style={styles.badgeIndicator} />
        <View style={[styles.typeBadge, { backgroundColor: typeBadgeBackgroundColor }]}>
       
          <Text style={styles.typeText}>{data.type}</Text>
        </View>
      </View>
      {/* Subtítulo */}
      <ThemedText style={[styles.subtitle, { color: subtitleColor }]}>
        {data.subtitle}
      </ThemedText>
      {/* Barra de progresso com a cor desejada */}
      <ProgressBar progress={data.progress} color={progressBarColor} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    // Aumentando a largura e diminuindo a altura, e corrigindo as bordas
    backgroundColor: "#EDEDED", 
    borderTopLeftRadius: 35, // Borda superior esquerda arredondada
    borderTopRightRadius: 0, // Borda superior direita reta
    borderBottomLeftRadius: 0, // Borda inferior esquerda reta
    borderBottomRightRadius: 35, // Borda inferior direita arredondada
    padding: 30, // Reduzindo o padding para diminuir a altura
    marginVertical: 10,
    width: '95%', // Aumentando a largura para 95% da tela
    height: '15%',
    alignSelf: 'center', // Centralizando o componente
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5, // Espaço entre o header e o subtítulo
  },
  title: {
    fontSize: 16,
    fontFamily: "Lexend-Bold",
    flex: 1, // Permite que o texto ocupe o espaço disponível
    marginRight: 10, // Espaço entre o título e a badge
  },
  subtitle: {
    fontSize: 11,
    fontFamily: "Lexend-Regular",
    marginBottom: 10, // Espaço entre o subtítulo e a barra de progresso
  },
  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 4,
    color: "#50704D",
  },
  badgeIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#50704D", // Cor do círculo, pode ser ajustado
    marginRight: 5,
  },
  typeText: {
    color: "#50704D",
    fontSize: 12,
    fontFamily: "Lexend-SemiBold",
  },
});

export default ArticleItem;
