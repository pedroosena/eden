import React from "react";
import { View, Text, StyleSheet } from "react-native";
import ThemedText from "../themedComponents/ThemedText";
import * as Progress from "react-native-progress";
import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";

const ArticleItem = ({ data, horizontal}) => {
   const { theme } = useTheme();
  // Ajustes de estilo para a "badge" e a cor do texto para combinar com a imagem
  const typeBadgeBackgroundColor = "#EDEDED"; // Cor de fundo da "badge" (verde escuro)
  const titleColor = "#254D33"; // Cor do título (verde escuro)
  const subtitleColor = "#607D6A"; // Cor do subtítulo (verde mais claro)

  return (
    <View style={styles.container}>
      {/* Header com o título e a badge lado a lado */}
      <View style={styles.header}>
        
        <ThemedText type="subtitle" style={[styles.title, { color: titleColor }]}>
          {data.title}
        </ThemedText> 
        {/* Badge de tipo de artigo, agora alinhada no canto superior direito */}
       
        <View style={[styles.typeBadge, { backgroundColor: typeBadgeBackgroundColor }]}>
          
          <Text style={styles.typeText}>{data.type}</Text>
           <View style={styles.badgeIndicator} />
        </View>
      </View>
      {/* Subtítulo */}
      <ThemedText style={[styles.subtitle, { color: subtitleColor }]}>
        {data.subtitle}
      </ThemedText>
      {/* Barra de progresso com a cor desejada */}
       <View style={styles.progressContainer}>
         <Progress.Bar
          style={styles.progress}
          progress={data.progresso / 100}
          color={theme.primary}
          unfilledColor="rgba(80, 112, 77, 0.8)"
          borderWidth={0}
          height={horizontal ? 8 : 10}
          width={null}
        />
          <ThemedText
          type='text'
          style={[styles.description, { fontSize: horizontal ? 10 : 13} ]}
        ></ThemedText>
        </View>
    </View>
  );
};

export default ArticleItem;
