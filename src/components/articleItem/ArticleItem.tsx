import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import ThemedText from "../themedComponents/ThemedText";
import * as Progress from "react-native-progress";
import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";
import ThemedView from "../themedComponents/ThemedView";
import colors from "../../../constants/colors";

const ArticleItem = ({ data, horizontal, onPress }) => {
  const { theme } = useTheme();

  const getColor = () => {
    switch (data?.type) {
      case "artigo":
        return theme.primary;
      case "receita":
        return colors.yellow;
      case "tutorial":
        return colors.brown;
      default:
        return theme.text; // fallback
    }
  };

  return (
    <TouchableOpacity onPress={onPress}>
      <ThemedView type="foreground" style={styles.container}>
        <View style={styles.header}>
          <ThemedText
            type="subtitle"
            style={[styles.title, { color: getColor() }]}
            numberOfLines={2}
          >
            {data?.title}
          </ThemedText>

          <View style={styles.typeBadge}>
            <Text style={[styles.typeText, { color: getColor() }]}>
              {data?.type}
            </Text>
            <View
              style={[styles.badgeIndicator, { backgroundColor: getColor() }]}
            />
          </View>
        </View>
        <ThemedText
          style={[styles.subtitle, { color: getColor() }]}
          numberOfLines={2}
        >
          {data?.subtitle}
        </ThemedText>
        <View style={styles.progressContainer}>
          <Progress.Bar
            style={styles.progress}
            progress={data.progresso / 100}
            color={getColor()}
            unfilledColor={getColor()}
            borderWidth={0}
            height={horizontal ? 8 : 10}
            width={null}
          />
        </View>
      </ThemedView>
    </TouchableOpacity>
  );
};

export default React.memo(ArticleItem);
