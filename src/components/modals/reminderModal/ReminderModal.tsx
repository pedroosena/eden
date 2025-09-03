import { View, Text, Pressable, Alert, TouchableOpacity } from "react-native";
import React, { useCallback, useContext, useEffect, useState } from "react";

import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
} from "@gorhom/bottom-sheet";

import ThemedView from "../../themedComponents/ThemedView";
import ThemedText from "../../themedComponents/ThemedText";

import { Fontisto } from "@expo/vector-icons";

import styles from "./styles";
import { ThemeContext, useTheme } from "../../../contexts/ThemeContext";
import { supabase } from "../../../lib/supabase";
import { useAuth } from "../../../contexts/AuthContext";
import { getPlant } from "../../../../services/plantService";
import { daysDifference } from "../../../utils/date";
import { updateWatering } from "../../../utils/trailHelpers";

export default function SettingsModal({ ref, snapPoints, data, onFinish }) {
  const { toggleTheme, theme } = useTheme();

  const [plantData, setPlantData] = useState({});

  const dateDifference = daysDifference(data.date);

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

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
      />
    ),
    []
  );

  function onConclude() {
    updateWatering(data.trail_id, data.id);
    onFinish();
    
  }

  useEffect(() => {
    async function fetchData() {
      const result = await getPlant(data.plant_id);
      setPlantData(result);
    }

    fetchData();
  }, [data]);

  return (
    <>
      <BottomSheetModal
        ref={ref}
        backdropComponent={renderBackdrop}
        snapPoints={snapPoints}
        index={1}
        enablePanDownToClose={true}
        handleIndicatorStyle={{ width: 100, backgroundColor: "#BFBFBF" }}
        backgroundStyle={{ backgroundColor: theme.background }}
      >
        <BottomSheetView style={styles.container}>
          <ThemedText type="title" style={styles.title}>
            Lembrete
          </ThemedText>

          <ThemedText type="text">
            {data.type == "watering" && "Regar " + plantData?.common_name}
          </ThemedText>
          <ThemedText type="text" style={styles.priority}>
            Data: {formatDate(dateDifference)}
          </ThemedText>

          {dateDifference <= 0 && (
            <TouchableOpacity
              style={styles.startButtonContainer}
              onPress={onConclude}
            >
              <ThemedText type="title" color="#FFF">
                Concluir
              </ThemedText>
            </TouchableOpacity>
          )}
        </BottomSheetView>
      </BottomSheetModal>
    </>
  );
}
