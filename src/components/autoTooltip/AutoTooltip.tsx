// import React, { useState, useEffect } from 'react';
// import { View, Text, TouchableOpacity, StyleSheet, Dimensions, ViewStyle } from 'react-native';
// import { Entypo } from '@expo/vector-icons';
// import { useTheme } from '../../contexts/ThemeContext'; 

// interface AutoTooltipProps {
//   message: string;
//   duration?: number; 
//   top?: number;      
//   left?: number;     
//   right?: number;    
//   style?: ViewStyle; 
// }

// const { width } = Dimensions.get('window');

// export default function AutoTooltip({ 
//   message, 
//   duration = 2000, 
//   top = 120, 
//   left = 20, 
//   right = 20,
//   style 
// }: AutoTooltipProps) {
//   const { theme } = useTheme();
//   const [isVisible, setIsVisible] = useState(true);

//   useEffect(() => {
//     const timer = setTimeout(() => {
//       setIsVisible(false);
//     }, duration);

//     return () => clearTimeout(timer);
//   }, [duration]);

//   if (!isVisible) {
//     return null;
//   }
//   const tooltipBackgroundColor = "#254D33"; 

//   return (
//     <View style={[styles.container, { top, left, right, backgroundColor: tooltipBackgroundColor }, style]}>
//       <Text style={[styles.text, { color: "#fff" }]}>{message}</Text>
      
      
//       <View style={[styles.arrow, { borderTopColor: tooltipBackgroundColor }]} /> 
//     </View>
//   );
// }

// const styles = StyleSheet.create({
//   container: {
//     position: 'absolute',
//     borderRadius: 3,
//     padding: 12,
//     marginHorizontal: 210, 
//     paddingVertical: 10,
//     paddingHorizontal: 15,
//     flexDirection: 'row',
//     alignItems: 'center',
//     elevation: 3, 
//     shadowColor: '#000000ff',
//     shadowOffset: { width: 0, height: 2 },
//     shadowOpacity: 0.1,
//     shadowRadius: 3.84,
//     zIndex: 10,
//     width: 130,
//     height: 35,
//       justifyContent: 'flex-start',
//   },
//   text: {
//     flex: 1,
//     fontSize: 10,
//     color: "#fff",
//     fontFamily: "Lexend-Bold",
//     fontWeight: 600,
//   },
//   arrow: {
//     position: 'absolute',
//   top: undefined, 
//   bottom: -9,
//      right: 10, 
//   left: undefined,
//     width: 0,
//     height: 0,
//     borderLeftWidth: 10,
//     borderRightWidth: 10,
//     borderTopWidth: 10, 

//     borderBottomWidth: 0,
//     borderLeftColor: 'transparent',
//     borderRightColor: 'transparent',
//   },
// });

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
  left = 20,
  right = 20,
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

  const tooltipBackgroundColor = "#254D33";

  return (
    <Animated.View
      style={[
        styles.container,
        {
          top,
          left,
          right,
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
    padding: 12,
    marginHorizontal: 210,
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
    justifyContent: "flex-start",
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
