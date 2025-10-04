
import React, { useState, useEffect, useRef } from "react";
import { View, Text, StyleSheet, Dimensions, ViewStyle, Animated } from "react-native";
import { useTheme } from "../../contexts/ThemeContext";

interface AutoTooltipProps {
  message: string;
  duration?: number;
  top?: number;
  left?: number;
  right?: number;
  style?: ViewStyle;
}

const { width } = Dimensions.get("window");

export default function AutoTooltip({
  message,
  duration = 2000,
  top = 120,
  style,
}: AutoTooltipProps) {
  const { theme } = useTheme();
  const [isVisible, setIsVisible] = useState(true);
  const fadeAnim = useRef(new Animated.Value(0)).current; // começa invisível

  useEffect(() => {
    // Fade in
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 300,
      useNativeDriver: true,
    }).start();

    // Fade out
    const timer = setTimeout(() => {
      Animated.timing(fadeAnim, {
        toValue: 0,
        duration: 400,
        useNativeDriver: true,
      }).start(() => setIsVisible(false)); // só desmonta no final
    }, duration);

    return () => clearTimeout(timer);
  }, [duration, fadeAnim]);

  if (!isVisible) {
    return null;
  }

  const tooltipBackgroundColor = theme.primary;

  return (
    <Animated.View
      style={[
        styles.container,
        {
          top,
          backgroundColor: tooltipBackgroundColor,
          opacity: fadeAnim, // aplica animação
        },
        style,
      ]}
    >
      <Text style={[styles.text, { color: "#fff" }]}>{message}</Text>
      <View style={[styles.arrow, { borderTopColor: tooltipBackgroundColor }]} />
    </Animated.View>
  );
}

const styles = StyleSheet.create({
  container: {
    position: "absolute",
    borderRadius: 3,
    paddingVertical: 10,
    paddingHorizontal: 15,
    flexDirection: "row",
    alignItems: "center",
    elevation: 3,
    shadowColor: "#000000ff",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 3.84,
    zIndex: 10,
    width: 130,
    height: 35,
    alignSelf: 'flex-end',
        
  },
  text: {
    flex: 1,
    fontSize: 10,
    color: "#fff",
    fontFamily: "Lexend-Bold",
    fontWeight: "600",
  },
  arrow: {
    position: "absolute",
    bottom: -9,
    right: 10,
    width: 0,
    height: 0,
    borderLeftWidth: 10,
    borderRightWidth: 10,
    borderTopWidth: 10,
    borderBottomWidth: 0,
    borderLeftColor: "transparent",
    borderRightColor: "transparent",
  },
});
