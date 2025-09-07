import {
  View,
  Text,
  Pressable,
  Alert,
  Touchable,
  TouchableOpacity,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";

import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
} from "@gorhom/bottom-sheet";

import ThemedText from "../../themedComponents/ThemedText";
import styles from "./styles";
import { useTheme } from "../../../contexts/ThemeContext";
import {
  getTrail,
  updateTrail,
  updateTrailStep,
} from "../../../../services/trailService";
import { getPlant } from "../../../../services/plantService";
import { daysDifference, formatDateTime } from "../../../utils/date";
import NewPlantingSteps from "../../newPlantingSteps/NewPlantingSteps";
import { Image } from "expo-image";

export default function TrailModal({ ref, snapPoints, data }) {
  if (!data.id) return null;

  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const [plantInfo, setPlantInfo] = useState<any>(null);
  const [trail, setTrail] = useState(data || null);
  const [step, setStep] = useState(0);

  const { date: startedDate, time: startedTime } = formatDateTime(
    trail?.created_at
  );

  function formatDaysDifference(days: number): string {
    if (days === 0) {
      return "Hoje";
    } else if (days > 0) {
      return `Daqui a ${days} dia${days > 1 ? "s" : ""}`;
    } else if (days == null) {
      return "";
    } else {
      const pastDays = Math.abs(days);
      return `${pastDays} dia${pastDays > 1 ? "s" : ""} atrás`;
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

  function onClose(index: number) {
    if (index == -1) {
      setStep(0);
      data = [];
    }
  }

  // buscar detalhes da planta
  useEffect(() => {
    async function fetchData() {
      setLoading(true);
      const result = await getPlant(data.plant_id);
      setPlantInfo(result);
      console.log("Planta: ", result.common_name);
      setLoading(false);
    }
    fetchData();
  }, [trail]);

  //buscar atualizações da trilha
  useEffect(() => {
    async function fetchTrailData() {
      const result = await getTrail(data.id);
      setTrail(result);
    }
    fetchTrailData();
  }, [step, data]);

  //steps
  async function startSteps() {
    setStep(trail.step || 1);
    console.log("COmecei o step no ", trail.step);
    console.log(data.step);
  }

  function onSubmitSteps() {
    setStep(0);
  }

  const nextStep = useCallback(() => {
    setStep((prev) => {
      const newStep = prev + 1;
      updateTrail(trail.id, { step: newStep });

      return newStep;
    });
  }, [trail]);

  const prevStep = useCallback(
    () => setStep((prev) => Math.max(prev - 1, 0)),
    []
  );

  return (
    <BottomSheetModal
      ref={ref}
      backdropComponent={renderBackdrop}
      snapPoints={snapPoints}
      index={1}
      onChange={onClose}
      enablePanDownToClose={true}
      handleIndicatorStyle={{ width: 100, backgroundColor: "#BFBFBF" }}
      backgroundStyle={{ backgroundColor: theme.background }}
    >
      <BottomSheetView style={styles.container}>
        {step > 0 ? (
          <NewPlantingSteps
            step={step}
            onBack={prevStep}
            onNext={nextStep}
            onSubmit={onSubmitSteps}
            data={plantInfo}
            trailId={trail.id}
          />
        ) : (
          <>
            <ThemedText type="title" color={theme.primary}>
              {plantInfo?.pt_name ? plantInfo?.pt_name : plantInfo?.common_name}
            </ThemedText>
            <Image
              source={{ uri: plantInfo?.image_url }}
              style={styles.image}
              placeholder={require("../../../../assets/images/image_placeholder.png")}
              placeholderContentFit="cover"
              contentFit="cover"
              transition={1000}
            />

            {trail.created_at != null && (
              <>
                <ThemedText type="text">
                  Trilha iniciada em: {startedDate} às {startedTime}
                </ThemedText>
                <ThemedText type="text">
                  Trilha iniciada em: {startedDate} às {startedTime}
                </ThemedText>
                <ThemedText type="text">
                  regar a cada {trail?.watering_frequency} dias
                </ThemedText>
                <ThemedText type="text">
                  Comestivel: {plantInfo?.edible_fruit == true ? "SIM" : "NÂO"}
                </ThemedText>
                <ThemedText type="text">{plantInfo?.sunlight}</ThemedText>
                <ThemedText type="text">
                  Ultima rega:{" "}
                  {formatDaysDifference(daysDifference(trail?.last_watering))}
                </ThemedText>
                <ThemedText type="text">
                  Próxima rega:{" "}
                  {formatDaysDifference(daysDifference(trail?.next_watering))}
                </ThemedText>
              </>
            )}

            {!trail?.finished && (
              <>
                <ThemedText> Você ainda não finalizou essa trilha </ThemedText>
                <TouchableOpacity onPress={startSteps}>
                  <ThemedText>Clique aqui para finalizar</ThemedText>
                </TouchableOpacity>
              </>
            )}
          </>
        )}
      </BottomSheetView>
    </BottomSheetModal>
  );
}
