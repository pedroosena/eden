import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";

const TherapyPlantItem = ({ data, index = 0 }) => { 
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

export default TherapyPlantItem;
