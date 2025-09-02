import { View, Text, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";

import ThemedText from "../themedComponents/ThemedText";

import { MaterialIcons, Feather } from "@expo/vector-icons";
import styles from "./styles";
import CardBackground from "../../../assets/svg/CardBackground";

import { getPlant } from "../../../services/plantService";
import { daysDifference, formatDateTime } from "../../utils/date";

export default function ReminderItem({ item, index, onPress, priority }) {
  const [plantData, setPlantData] = useState({});

  const date = daysDifference(item.date);

  function formatDate(date: number): string {
    if (date === 0) {
      return "Hoje";
    } else if (date == 1) {
      return "Amanhã"
    }else if (date > 0) {
      return `Daqui a ${days} dia${days > 1 ? "s" : ""}`;
    } else {
      const pastDate = Math.abs(days);
      return `${pastDate} dia${pastDate > 1 ? "s" : ""} atrás`;
    }
  }

  useEffect(() => {
    async function fetchData() {
      const result = await getPlant(item.plant_id);
      setPlantData(result);
    }

    fetchData();
  }, []);

  return (
    <View style={index === 0 ? styles.firstItemContainer : styles.container}>
      {index != 0 && (
        <CardBackground
          width="100%"
          height={87}
          style={{ position: "absolute", left: 0, top: -14 }}
        />
      )}

      <TouchableOpacity onPress={onPress} style={[styles.content]}>
        <View style={{ flexDirection: "row" }}>
          <MaterialIcons name="water-drop" size={28} color="#fff" />

          <View style={styles.descriptionContainer}>
            <ThemedText type="text" style={styles.title}>
              {item.type == "watering" && "Regar " + plantData.common_name}
            </ThemedText>
            <ThemedText type="text" style={styles.priority}>
              Prioridade: {priority}
            </ThemedText>
            <ThemedText type="text" style={styles.priority}>
              Data: {formatDate(date)}
            </ThemedText>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}
