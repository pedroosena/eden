import React from "react";
import { View, TouchableOpacity, Image } from "react-native";

import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";


export default function HeaderIcons({ onPress }: { onPress: () => void}) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <View style={styles.icons}>
        <TouchableOpacity onPress={onPress}>
          <Image source={require("../../../assets/icons/settings-icon.png")} />
        </TouchableOpacity>
        <Image
          style={styles.logo}
          source={require("../../../assets/icons/green-logo.png")}
        />
      </View>
    </View>
  );
}
