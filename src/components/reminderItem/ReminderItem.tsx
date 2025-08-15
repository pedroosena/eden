import { View, Text } from "react-native";
import React from "react";

import ThemedText from "../themedComponents/ThemedText";

import { MaterialIcons, Feather } from "@expo/vector-icons";
import styles from "./styles";
import CardBackground from "../../../assets/svg/CardBackground";

export default function ReminderItem({ item, index, onChange }) {
  return (
    <View style={index === 0 ? styles.firstItemContainer : styles.container}>
      {index != 0 && (
        <CardBackground
          width="100%"
          height={87}
          style={{ position: "absolute", left: 0, top: -14 }}
        />
      )}

      <View style={[styles.content, ]}>
        <View style={{ flexDirection: "row" }}>
          <MaterialIcons name="water-drop" size={28} color="#fff" />

          <View style={styles.descriptionContainer}>
            <ThemedText type="text" style={styles.title}>
              {item.titulo}
            </ThemedText>
            <ThemedText style={styles.priority}>{item.prioridade}</ThemedText>
          </View>
        </View>

        <View style={styles.checkboxContainer}>
          {item.concluido && <Feather name="check" size={15} color="#000" />}
        </View>
      </View>
    </View>
  );
}
