import { View, Alert, TouchableOpacity, ActivityIndicator } from "react-native";
import React, { useCallback, useEffect, useMemo, useState } from "react";

import {
  BottomSheetModal,
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";

import ThemedText from "../../themedComponents/ThemedText";
import styles from "./styles";
import { useTheme } from "../../../contexts/ThemeContext";
import { MaterialIcons } from "@expo/vector-icons";

import {
  deleteTrail,
  getTrail,
  updateTrail,
} from "../../../../services/trailService";
import { getPlant } from "../../../../services/plantService";
import { daysDifference, formatDateTime } from "../../../utils/date";
import NewPlantingSteps from "../../newPlantingSteps/NewPlantingSteps";
import { Image } from "expo-image";
import { translateText } from "../../../../services/translateService";

import AwesomeAlert from "react-native-awesome-alerts";
import { MotiView } from "moti";

export default function TrailModal({ ref, snapPoints, data, onDismiss }) {
  //if (!data?.id) return null;

  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const [plantInfo, setPlantInfo] = useState<any>(null);
  const [trail, setTrail] = useState(data || null);
  const [step, setStep] = useState(0);

  const [expandPruning, setExpandPruning] = useState(false);
  const [expandSunlight, setExpandSunlight] = useState(false);
  const [expandWatering, setExpandWatering] = useState(false);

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
      if (step > 0) onDismiss();
      if (step > 0) onDismiss();
    }
  }

  async function handleDeleteTrail() {
    Alert.alert(
      "Excluir trilha",
      "Você tem certeza que deseja excluir esta trilha? Esta ação não pode ser desfeita e removerá todos os lembretes relacionados.",
      [
        {
          text: "Não",
          style: "cancel",
        },
        {
          text: "Sim",
          style: "destructive", // Deixa o botão vermelho (em iOS)
          onPress: async () => {
            await deleteTrail(trail.id);
            ref.current.dismiss();
            onDismiss();
            onDismiss();
          },
        },
      ],
      { cancelable: true }
    );
  }

  async function fetchData() {
    setLoading(true);
    try {
      // Busca o detalhe da planta (componente mais lento)
      const plantResult = await getPlant(data.plant_id);
      setPlantInfo(plantResult);

      // Busca o trail mais atualizado (em paralelo/logo em seguida)
      const updatedTrail = await getTrail(data.id);
      setTrail(updatedTrail);
    } catch (error) {
      console.error("Erro ao buscar dados da trilha:", error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!data?.id) {
      setPlantInfo(null);
      setTrail(null);
      return;
    }

    fetchData();
  }, [data?.id]); // Apenas data.id como dependência

  // Busca atualizações da trilha APENAS quando o passo (step) muda
  useEffect(() => {
    if (step > 0 && trail?.id) {
      async function fetchTrailData() {
        const result = await getTrail(trail.id);
        setTrail(result);
      }
      fetchTrailData();
    }
  }, [step]);

  //steps
  async function startSteps() {
    setStep(trail.step || 1);
    console.log("COmecei o step no ", trail.step);
    console.log(data.step);
  }

  async function onSubmitSteps() {
    setStep(0);
    await fetchData();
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

  const translatedSunlight = useMemo(() => {
    const sunlight = plantInfo?.sunlight.join(", ");
    if (sunlight) {
      return translateText(sunlight, "EN", "PT") || sunlight;
    }
    return "";
  }, [plantInfo?.sunlight]);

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
      ////onDismiss={onDismiss}
    >
      <BottomSheetScrollView contentContainerStyle={styles.container}>
        {step > 0 ? (
          <NewPlantingSteps
            step={step}
            onBack={prevStep}
            onNext={nextStep}
            onSubmit={onSubmitSteps}
            data={plantInfo}
            trailId={trail.id}
            theme={theme}
          />
        ) : loading || !plantInfo ? ( // OTIMIZAÇÃO: Exibe um spinner IMEDIATAMENTE enquanto o plantInfo é carregado
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color={theme.primary} />
            <ThemedText type="text" style={{ marginTop: 10 }}>
              Carregando detalhes...
            </ThemedText>
          </View>
        ) : (
          <>
            <ThemedText type="title" color={theme.primary}>
              {plantInfo?.pt_name ? plantInfo?.pt_name : plantInfo?.common_name}
            </ThemedText>

            <ThemedText type="subtitle" style={{ marginBottom: 20 }}>
              {plantInfo?.scientific_name}
            </ThemedText>

            {trail?.created_at != null && (
              <>
                <ThemedText type="text" color={theme.primary}>
                  Trilha iniciada em: {startedDate} às {startedTime}
                </ThemedText>
                <ThemedText type="text" color={theme.primary}>
                  Regar a cada {trail?.watering_frequency} dias
                </ThemedText>
                <ThemedText type="text" color={theme.primary}>
                  Comestivel: {plantInfo?.edible_fruit == true ? "SIM" : "NÃO"}
                </ThemedText>
                <ThemedText type="text" color={theme.primary}>
                  Venenosa para pets:{" "}
                  {plantInfo?.poisonous_to_pets == true ? "SIM" : "NÃO"}
                </ThemedText>

                <View style={styles.line}></View>

                <ThemedText type="text">
                  Taxa de Crescimento:{" "}
                  {plantInfo?.growth_rate === "High"
                    ? "Alta"
                    : plantInfo?.growth_rate === "Low"
                    ? "Baixa"
                    : plantInfo?.growth_rate === "Moderate"
                    ? "Moderada"
                    : plantInfo?.growth_rate ||
                      "Não foi possível obter essa informação"}
                </ThemedText>
                <ThemedText type="text">
                  Tipo de sombra: {translatedSunlight}
                </ThemedText>
                {trail?.last_watering && (
                  <ThemedText type="text">
                    Ultima rega:{" "}
                    {formatDaysDifference(daysDifference(trail?.last_watering))}
                  </ThemedText>
                )}

                <View style={{ marginBottom: 15 }}></View>

                <ThemedText type="text">
                  Medicinal: {plantInfo?.medicinal == true ? "SIM" : "NÃO"}
                </ThemedText>

                <ThemedText type="text">
                  Próxima rega:{" "}
                  {formatDaysDifference(daysDifference(trail?.next_watering))}
                </ThemedText>

                <Image
                  source={{ uri: plantInfo?.image_url }}
                  style={styles.image}
                  placeholder={require("../../../../assets/images/image_placeholder.png")}
                  placeholderContentFit="cover"
                  contentFit="cover"
                  transition={1000}
                />

                <View style={styles.line}></View>

                <ThemedText type="text">Benefícios:</ThemedText>
                <ThemedText type="text">{plantInfo?.pt_description}</ThemedText>

                <View style={styles.line}></View>

                <ThemedText color={theme.title} style={{ marginBottom: 15 }}>
                  Guias de cuidado:
                </ThemedText>

                <View style={styles.guideContainer}>
                  <TouchableOpacity
                    style={styles.guideHeader}
                    onPress={() => setExpandWatering(!expandWatering)}
                  >
                    <ThemedText color={theme.title}>Rega</ThemedText>
                    <MaterialIcons
                      name={expandWatering ? "expand-less" : "expand-more"}
                      size={30}
                      color={theme.title}
                    />
                  </TouchableOpacity>
                  {expandWatering && (
                    <>
                      <MotiView
                        from={{ opacity: 0, translateY: -10 }}
                        animate={{ opacity: 1, translateY: 0 }}
                        exit={{ opacity: 0, translateY: -10 }}
                        transition={{ type: "timing", duration: 300 }}
                      >
                        <ThemedText type="text">
                          {trail?.care_guides.watering}
                        </ThemedText>
                      </MotiView>
                    </>
                  )}
                </View>

                <View style={styles.guideContainer}>
                  <TouchableOpacity
                    style={styles.guideHeader}
                    onPress={() => setExpandPruning(!expandPruning)}
                  >
                    <ThemedText color={theme.title}>Poda</ThemedText>
                    <MaterialIcons
                      name={expandPruning ? "expand-less" : "expand-more"}
                      size={30}
                      color={theme.title}
                    />
                  </TouchableOpacity>
                  {expandPruning && (
                    <MotiView
                      from={{ opacity: 0, translateY: -10 }}
                      animate={{ opacity: 1, translateY: 0 }}
                      exit={{ opacity: 0, translateY: -10 }}
                      transition={{ type: "timing", duration: 300 }}
                    >
                      <ThemedText type="text">
                        {trail?.care_guides.pruning}
                      </ThemedText>
                    </MotiView>
                  )}
                </View>

                <View style={styles.guideContainer}>
                  <TouchableOpacity
                    style={styles.guideHeader}
                    onPress={() => setExpandSunlight(!expandSunlight)}
                  >
                    <ThemedText color={theme.title}>Luz Solar</ThemedText>
                    <MaterialIcons
                      name={expandSunlight ? "expand-less" : "expand-more"}
                      size={30}
                      color={theme.title}
                    />
                  </TouchableOpacity>
                  {expandSunlight && (
                    <MotiView
                      from={{ opacity: 0, translateY: -10 }}
                      animate={{ opacity: 1, translateY: 0 }}
                      exit={{ opacity: 0, translateY: -10 }}
                      transition={{ type: "timing", duration: 300 }}
                    >
                      <ThemedText type="text">
                        {trail?.care_guides.sunlight}
                      </ThemedText>
                    </MotiView>
                  )}
                </View>
              </>
            )}

            {!trail?.finished && (
              <>
                <Image
                  source={{ uri: plantInfo?.image_url }}
                  style={styles.image}
                  placeholder={require("../../../../assets/images/image_placeholder.png")}
                  placeholderContentFit="cover"
                  contentFit="cover"
                  transition={1000}
                />
                <View style={styles.line}></View>
                <ThemedText>Você ainda não finalizou essa trilha </ThemedText>
                <TouchableOpacity onPress={startSteps}>
                  <ThemedText style={{ color: theme.primary }}>
                    Clique aqui para finalizar
                  </ThemedText>
                </TouchableOpacity>
              </>
            )}
          </>
        )}
        {step <= 0 && !loading && (
          <TouchableOpacity
            onPress={handleDeleteTrail}
            style={{
              marginTop: 20,
              width: "100%",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <ThemedText type="title" color={theme.title}>
              Excluir trilha
            </ThemedText>
          </TouchableOpacity>
        )}
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
}
