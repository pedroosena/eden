import React from "react";
import { View, TouchableOpacity, Image } from "react-native";

import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";
import Icon from "../../../assets/icons";


export default function HeaderIcons({ onPress }: { onPress: () => void}) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.icons}>
        <TouchableOpacity onPress={onPress}>
          <Icon name="settings" color={theme.primary} />
        </TouchableOpacity>
        <Icon name="logo" color={theme.primary} />
      </View>
    </View>
  );
}
