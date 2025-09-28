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
import { getTrail } from "../../../../services/trailService";

export default function ReminderModal({ ref, snapPoints, data, onFinish }) {
  const { toggleTheme, theme } = useTheme();

  const [plantData, setPlantData] = useState({});
  const [trailData, setTrailData] = useState({});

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

  async function onConclude() {
    ref.current.dismiss()
    await updateWatering(data.trail_id, data.id);
    onFinish();
  }

  useEffect(() => {
    async function fetchData() {
      const plantResult = await getPlant(data.plant_id);
      const trailResult = await getTrail(data.trail_id);
      setPlantData(plantResult);
      setTrailData(trailResult);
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
          <ThemedText
            type="title"
            color={theme.title}
            style={{ alignSelf: "center", marginBottom: 30, fontSize: 22 }}
          >
            Lembrete
          </ThemedText>

          {data.type == "watering" ? (
            <>
              <ThemedText type="subtitle" color={theme.title}>
                {"Regar " + plantData?.common_name}
              </ThemedText>
              <ThemedText type="subtitle" color={theme.title}>
                Data: {formatDate(dateDifference)}
              </ThemedText>

              {dateDifference <= 0 && (
                <>
                  <ThemedText
                    style={{ marginTop: 20 }}
                    type="text"
                    color={theme.title}
                  >
                    Confira os detalhes antes de regar:
                  </ThemedText>
                  <ThemedText type="text" style={styles.description}>
                    {trailData.care_guides?.watering}
                  </ThemedText>
                  <View style={{ alignItems: "center", width: "100%" }}>
                    <TouchableOpacity
                      style={styles.startButtonContainer}
                      onPress={onConclude}
                    >
                      <ThemedText type="title" color="#FFF">
                        Concluir
                      </ThemedText>
                    </TouchableOpacity>
                  </View>
                </>
              )}
            </>
          ) : (
            <>
            <ThemedText type="subtitle" color={theme.title}>
                Está na época de podar {plantData?.pt_name}!
              </ThemedText>
              <ThemedText type="text" color={theme.title} style={{marginTop: 20}}>
                Leia as informações para ter certeza que é
                necessário
              </ThemedText>

              <ThemedText type="text" style={styles.description}>
                {trailData?.care_guides?.pruning}
              </ThemedText>
            </>
          )}
        </BottomSheetView>
      </BottomSheetModal>
    </>
  );
}
