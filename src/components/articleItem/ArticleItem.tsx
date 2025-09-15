import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import ThemedText from "../themedComponents/ThemedText";
import * as Progress from "react-native-progress";
import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";
import ThemedView from "../themedComponents/ThemedView";

const ArticleItem = ({ data, horizontal, onPress}) => {
   const { theme } = useTheme();

  const titleColor = "#254D33"; 
  const subtitleColor = "#607D6A"; 

  return (
    <ThemedView type="foreground" style={styles.container}>
    <TouchableOpacity  onPress={onPress}>     
      <View style={styles.header}>
        
        <ThemedText type="subtitle" style={[styles.title, { color: theme.primary }]}>
          {data.title}
        </ThemedText> 
       
        <View style={[styles.typeBadge]}>
          
          <Text style={styles.typeText}>{data.type}</Text>
           <View style={styles.badgeIndicator} />
        </View>
      </View>
      <ThemedText style={[styles.subtitle, { color: subtitleColor }]}>
        {data.subtitle}
      </ThemedText>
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
     
      
    </TouchableOpacity> </ThemedView>
  );
};

export default ArticleItem;
