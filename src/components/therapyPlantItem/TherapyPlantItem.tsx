import React from "react";
import { View, Text, StyleSheet, TouchableOpacity } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";

const TherapyPlantItem = ({ data, index = 0, onPress }) => { 
  const { theme } = useTheme();

  const colorSequence = [
    { background: "#607D6A", text: "#FFFFFF", border: "#607D6A" }, 
    { background: "#9BAA58", text: "#ffffffff", border: "#9BAA58" }, 
    { background: "#7C6956", text: "#FFFFFF", border: "#7C6956" }, 
  ];

  const colors = colorSequence[index % colorSequence.length] || {
    background: theme.background,
    text: theme.title,
    border: theme.border,
  };

  return (
    <View style={[styles.container, { backgroundColor: colors.background }]}>
      <TouchableOpacity onPress={onPress}>
        <Text numberOfLines={2} style={[styles.title, { color: colors.text }]}>{data.name}</Text>
        <Text numberOfLines={1} style={[styles.subtitle, { color: colors.text }]}>{data.subtitle}</Text>
      </TouchableOpacity>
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
    
    marginBottom: 30,
    position: "relative",
    overflow: "visible",
  },
  title: {
    fontFamily: "Lexend-Bold",
    fontSize: 14,
    lineHeight: 15,
  },
  subtitle: {
    fontFamily: "Lexend-Regular",
    fontSize: 10,
  },
});

export default TherapyPlantItem;
