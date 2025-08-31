import { Pressable, Text, TouchableOpacity, View } from "react-native";
import React, { useCallback, useEffect, useState } from "react";

import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
  BottomSheetFlatList,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";

import ThemedView from "../themedComponents/ThemedView";
import ThemedText from "../themedComponents/ThemedText";
import PlantDetails from "../plantDetails/PlantDetails";
import NewPlantItem from "../newPlantItem/NewPlantItem";

import { EvilIcons, Ionicons } from "@expo/vector-icons";

import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";

import { supabase } from "../../lib/supabase";
import perenual from "../../../services/api";
import { perenualKey } from "../../../services/api";

import testData from "../../../teste.json";
import { TextInput } from "react-native-gesture-handler";
import { useAuth } from "../../contexts/AuthContext";
import NewPlantingSteps from "../newPlantingSteps/NewPlantingSteps";
import {
  createTrail,
  finishTrail,
  updateTrailStep,
} from "../../../services/trailService";
import { translateText } from "../../../services/translateService";
import Icon from "../../../assets/icons";

export default function NewPlantingModal({ ref, snapPoints }) {
  const { theme } = useTheme();
  const { user } = useAuth();

  const [data, setData] = useState([]);
  const [plantData, setPlantData] = useState([null]);
  const [selectedPlantId, setSelectedPlantId] = useState(null);
  const [search, setSearch] = useState("");
  const [step, setStep] = useState(0);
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

  function selectPlant(item) {
    setSelectedPlantId(item.id);
    console.log(item.id)
  }

  function closePlantDetails() {
    setSelectedPlantId(null);
  }

  //buscar dados da pesquisa
  async function fetchData(search: string) {
    const translatedSearch = await translateText(search, "PT", "EN");
    console.log("PEsquisa traduzida ", translatedSearch);
    const response = await perenual
      .get("v2/species-list", {
        params: {
          key: perenualKey,
          q: translatedSearch[0],
        },
      })
      .catch((err) => {
        console.log(err);
      });
    setData(response.data.data);
    //console.log(response.data.data);
  }

  //buscar detalhes da planta
  useEffect(() => {
    if (!selectedPlantId) return;

    async function fetchPlantData() {
      const response = await perenual
        .get(`v2/species/details/${selectedPlantId}`, {
          params: {
            key: perenualKey,
          },
        })
        .catch((err) => {
          console.log("Erro ao buscar detalhes da planta", err);
          setPlantData(testData);
        });
      setPlantData(response.data);
      //console.log(response.data.common_name);
    }

    fetchPlantData();
  }, [selectedPlantId]);

  //steps
  async function startTrail() {
    const trail = await createTrail(user?.id, plantData, 1);
    setCurrentTrail(trail.id);

    setStep(1);
  }

  function onSubmitSteps() {
    setStep(0);
  }

  const nextStep = useCallback(() => {
    setStep((prev) => {
      const newStep = prev + 1;
      updateTrailStep(currentTrail, newStep);
      return newStep;
    });
  }, [currentTrail]);

  const prevStep = useCallback(
    () => setStep((prev) => Math.max(prev - 1, 0)),
    []
  );

  //STEPS
  if (step > 0) {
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
          <BottomSheetView style={{ flex: 1 }}>
            <View style={styles.container}>
              <NewPlantingSteps
                step={step}
                onBack={prevStep}
                onNext={nextStep}
                onSubmit={onSubmitSteps}
                data={plantData}
                trailId={currentTrail}
              />
            </View>
          </BottomSheetView>
        </BottomSheetModal>
      </>
    );
  }

  //MOSTRAR INFO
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
        <View style={styles.container}>
          {selectedPlantId == null ? (
            <>
              <ThemedText
                type="subtitle"
                style={[styles.title, { color: theme.title }]}
              >
                Novo plantio
              </ThemedText>

              <ThemedText type="subtitle">
                Lorem Ipsum is simply dummy text
              </ThemedText>

              <View style={styles.searchContainer}>
                <ThemedView type="foreground" style={styles.searchBarContainer}>
                  <EvilIcons name="search" size={30} color="#9C9C9C" />
                  <TextInput
                    style={styles.input}
                    value={search}
                    onChangeText={setSearch}
                    onSubmitEditing={() => fetchData(search)}
                  />
                </ThemedView>

                <TouchableOpacity style={styles.filterContainer}>
                  <Ionicons name="filter" size={30} color="#fff" />
                </TouchableOpacity>
              </View>

              <BottomSheetFlatList
                data={data}
                showsVerticalScrollIndicator={false}
                style={{ paddingBottom: 500 }}
                renderItem={({ item }) => (
                  <NewPlantItem data={item} onPress={() => selectPlant(item)} />
                )}
              />
            </>
          ) : (
            <PlantDetails
              data={plantData}
              onPress={startTrail}
              onClose={closePlantDetails}
            />
          )}
        </View>
      </BottomSheetModal>
    </>
  );
}
