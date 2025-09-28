import { View, ActivityIndicator } from "react-native";
import React from "react";
import { useNavigation } from "@react-navigation/native";
import colors from "../../constants/colors";
import { useTheme } from "../contexts/ThemeContext";

export default function Index() {
  const { theme } = useTheme();
  return (
    <View
      style={{
        flex: 1,
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme?.background,
      }}
    >
      <ActivityIndicator size={"large"} color={colors.primary} />
    </View>
  );
}
