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
  createTrail,
  getTrail,
  updateTrail,
  updateTrailStep,
} from "../../../../services/trailService";
import { getPlant } from "../../../../services/plantService";
import { daysDifference, formatDateTime } from "../../../utils/date";
import NewPlantingSteps from "../../newPlantingSteps/NewPlantingSteps";
import { Image } from "expo-image";
import PlantDetails from "../../plantDetails/PlantDetails";
import { useAuth } from "../../../contexts/AuthContext";

export default function PlantModal({ ref, snapPoints, data }) {
  if (!data) return null;

  const { theme } = useTheme();
  const { user } = useAuth();

  const [startTrailLoading, setStartTrailLoading] = useState(false);
  const [step, setStep] = useState(null);
  const [currentTrail, setCurrentTrail] = useState("");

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
      data = [];
      setStep(0);
    }
  }

  async function startTrail() {
    if (startTrailLoading) return;

    setStartTrailLoading(true);
    const trail = await createTrail(user?.id, data, 1);
    setCurrentTrail(trail.id);

    setStep(1);
    setStartTrailLoading(false);
  }

  const nextStep = useCallback(() => {
    setStep((prev) => {
      const newStep = prev + 1;
      updateTrail(currentTrail, { step: newStep });
      return newStep;
    });
  }, [currentTrail]);

  const prevStep = useCallback(
    () => setStep((prev) => Math.max(prev - 1, 0)),
    []
  );

  function onSubmitSteps() {
    setStep(0);
  }

  if (step > 0) {
    return (
      <>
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
          <BottomSheetView>
            <View style={styles.container}>
              <NewPlantingSteps
                step={step}
                onBack={prevStep}
                onNext={nextStep}
                onSubmit={onSubmitSteps}
                data={data}
                trailId={currentTrail}
                theme={theme}
              />
            </View>
          </BottomSheetView>
        </BottomSheetModal>
      </>
    );
  }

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
      <View style={styles.container}>
        <PlantDetails
          data={data}
          onClose={() => ref.current?.dismiss()}
          onPress={startTrail}
          theme={theme}
          loading={startTrailLoading}
        />
      </View>
    </BottomSheetModal>
  );
}
