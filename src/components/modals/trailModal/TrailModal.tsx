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
import { getPlant, getTrail, updateTrailStep } from "../../../../services/trailService";
import { formatDateTime } from "../../../utils/date";
import NewPlantingSteps from "../../newPlantingSteps/NewPlantingSteps";

export default function TrailModal({ ref, snapPoints, data }) {

    if (!data) return;

  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const [plantInfo, setPlantInfo] = useState<any>(null);
  const [trail, setTrail] = useState(data || null);
  const [step, setStep] = useState(0);

  const { date: startedDate, time: startedTime } = formatDateTime(
    data.created_at
  );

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
      setTrail({})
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
  }, [data]);

  //buscar atualizações da trilha 
  useEffect(() => {
    async function fetchTrailData() {
      const result = await getTrail(data.id);
      setTrail(result);
      console.log("TRilhahahahahahaha", result.id)
    }
    fetchTrailData();
  }, [step, data]);

  //steps
  async function startSteps() {
    setStep(trail.step || 1);
    console.log("COmecei o step no ", trail.step);
    console.log(data.step)
  }

  function onSubmitSteps() {
    setStep(0);
  }

  const nextStep = useCallback(() => {
    setStep((prev) => {
      const newStep = prev + 1;
      updateTrailStep(trail.id, newStep);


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
            <ThemedText type="title">{plantInfo?.common_name}</ThemedText>

            <ThemedText type="text">
              Trilha iniciada em: {startedDate} às {startedTime}
            </ThemedText>

            {trail?.finished ? (
              <ThemedText>FInalizado</ThemedText>
            ) : (
              <>
                <ThemedText> finalziar </ThemedText>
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
