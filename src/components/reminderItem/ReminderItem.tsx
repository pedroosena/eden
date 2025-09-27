import { View, Text, TouchableOpacity } from "react-native";
import React, { useEffect, useState } from "react";

import ThemedText from "../themedComponents/ThemedText";

import { MaterialIcons, Ionicons } from "@expo/vector-icons";
import styles from "./styles";
import CardBackground from "../../../assets/svg/CardBackground";

import { getPlant } from "../../../services/plantService";
import { daysDifference, formatDateTime } from "../../utils/date";
import colors from "../../../constants/colors";

export default function ReminderItem({ item, index, onPress, priority }) {
  const [plantData, setPlantData] = useState({});
  const [showReminder, setShowReminder] = useState(true);

  const backgroundColors = {
    High: colors.brown,
    Medium: colors.yellow,
    Low: colors.green,
  };

  const translatedPriority = {
    High: "Alta",
    Medium: "Média",
    Low: "Baixa",
  };

  const dateDiff = daysDifference(item.date);

  function formatDate(date: number): string {
    if (date === 0) {
      return "Hoje";
    } else if (date == 1) {
      return "Amanhã";
    } else if (date > 0) {
      return `Daqui a ${date} dia${date > 1 ? "s" : ""}`;
    } else {
      const pastDate = Math.abs(date);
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

  if (!showReminder) return null;

  const title =
    item.type === "watering"
      ? `Regar ${plantData?.pt_name || plantData?.common_name || ""}`
      : `Podar ${plantData?.pt_name || plantData?.common_name || ""}`;

  const dateLabel =
    item.type === "pruning"
      ? "Clique para ver mais informações"
      : "Para: " + formatDate(dateDiff);

  return (
    <View
      style={
        index === 0
          ? [
              styles.firstItemContainer,
              { backgroundColor: backgroundColors[priority] },
            ]
          : styles.container
      }
    >
      {index != 0 && (
        <CardBackground
          width="100%"
          height={87}
          fillColor={backgroundColors[priority]}
          style={{ position: "absolute", left: 0, top: -14 }}
        />
      )}

      <TouchableOpacity onPress={onPress} style={[styles.content]}>
        <View style={{ flexDirection: "row" }}>
          {item.type == "watering" ? (
            <MaterialIcons name="water-drop" size={28} color="#fff" />
          ) : (
            <Ionicons name="cut" size={28} color="#fff" />
          )}

          <View style={styles.descriptionContainer}>
            <ThemedText type="text" style={styles.title}>
              {title}
            </ThemedText>
            {item.type == "watering"}
            <ThemedText type="text" style={styles.priority}>
              {item.type == "watering"
                ? "Prioridade: " + translatedPriority[priority]
                : "Durante esse mês"}
            </ThemedText>
            <ThemedText type="text" style={styles.priority}>
              {dateLabel}
            </ThemedText>
          </View>
        </View>
      </TouchableOpacity>
    </View>
  );
}
