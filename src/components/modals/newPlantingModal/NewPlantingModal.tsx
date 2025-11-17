import {
  TouchableOpacity,
  View,
  TextInput,
  ActivityIndicator,
  Keyboard,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";

import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
  BottomSheetFlatList,
} from "@gorhom/bottom-sheet";

import Popover, { PopoverPlacement } from "react-native-popover-view";

import ThemedView from "../../themedComponents/ThemedView";
import ThemedText from "../../themedComponents/ThemedText";
import PlantDetails from "../../plantDetails/PlantDetails";
import NewPlantItem from "../../newPlantItem/NewPlantItem";
import NewPlantingSteps from "../../newPlantingSteps/NewPlantingSteps";

import styles from "./styles";
import { useTheme } from "../../../contexts/ThemeContext";
import { LinearGradient } from "expo-linear-gradient";

import perenual from "../../../../services/api";
import { perenualKey } from "../../../../services/api";

import testData from "../../../../teste.json";
import { useAuth } from "../../../contexts/AuthContext";

import { createTrail, updateTrail } from "../../../../services/trailService";
import { translateText } from "../../../../services/translateService";
import Icon from "../../../../assets/icons";
import FilterCheckBox from "../../filterCheckbox/FilterCheckBox";
import FilterPicker from "../../filterPicker/FilterPicker";
import { getPlant, savePlant } from "../../../../services/plantService";

export default function NewPlantingModal({ ref, snapPoints }) {
  const { theme } = useTheme();
  const { user } = useAuth();

  const [data, setData] = useState([]);
  const [plantData, setPlantData] = useState(null);
  const [selectedPlantId, setSelectedPlantId] = useState(null);
  const [search, setSearch] = useState("");
  const [step, setStep] = useState(null);
  const [currentTrail, setCurrentTrail] = useState("");
  const [loading, setLoading] = useState(false);
  const [detailLoading, setDetailLoading] = useState(false);
  const [startTrailLoading, setStartTrailLoading] = useState(false);
  const [searched, setSearched] = useState(false);

  const [edibleFilter, setEdibleFilter] = useState(false);
  const [indoorFilter, setIndoorFilter] = useState(false);
  const [poisonousFilter, setPoisonousFilter] = useState(false);
  const [sunlightFilter, setSunlightFilter] = useState(null);
  const [wateringFilter, setWateringFilter] = useState(null);

  const renderBackdrop = useCallback(
    (props) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
      />
    ),
    []
  );

  function selectPlant(item) {
    setPlantData(null);
    setSelectedPlantId(item.id);
    console.log("Planta selecionada ID: ", item.id);
  }

  function closePlantDetails() {
    setSelectedPlantId(null);
    setPlantData(null);
  }

  async function fetchData(search) {
    setLoading(true);

    const translatedSearch = await translateText(search, "PT", "EN");
    console.log("PEsquisa traduzida ", translatedSearch);

    const response = await perenual
      .get("v2/species-list", {
        params: {
          key: perenualKey,
          q: translatedSearch[0],
          edible: edibleFilter == true ? true : "",
          indoor: indoorFilter == true ? true : "",
          poisonous: poisonousFilter == true ? false : "",
          sunlight: sunlightFilter == null ? "" : sunlightFilter,
          watering: wateringFilter == null ? "" : wateringFilter,
        },
      })
      .catch((err) => {
        console.log(err);
      });

    setLoading(false);
    setData(response.data.data);
    setSearched(true);
  }

  useEffect(() => {
    if (!selectedPlantId) return;

    async function fetchPlantData() {
      console.log(selectedPlantId);
      setDetailLoading(true);
      const plant = await getPlant(selectedPlantId);

      if (plant == null) {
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

        await savePlant(response.data);
        const plant = await getPlant(response.data.id);
        setPlantData(plant);
      } else {
        setPlantData(plant);
      }

      setDetailLoading(false);
    }

    fetchPlantData();
  }, [selectedPlantId]);

  async function startTrail() {
    if (startTrailLoading) return;

    setStartTrailLoading(true);
    const trail = await createTrail(user?.id, plantData, 1);
    setCurrentTrail(trail.id);

    setStep(1);
    setStartTrailLoading(false);
  }

  function onSubmitSteps() {
    setStep(0);
    ref.current.dismiss();
  }

  const onClose = useCallback((index) => {
    if (index === -1) {
      setStep(0);
      console.log("ASDSD ", data)
      if (searched && data?.length === 0) {
        setData([]);
        setSearch("");
        setLoading(false);
        setSearched(false);
      }
    }
  }, [data, searched]);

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
                data={plantData}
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
        <View style={styles.container}>
          {selectedPlantId == null ? (
            <>
              <ThemedText
                type="subtitle"
                style={[styles.title, { color: theme.title }]}
              >
                Novo plantio
              </ThemedText>

              <ThemedText type="text">
                Use o nome científico para mais precisão!
              </ThemedText>

              <View style={styles.searchContainer}>
                <ThemedView
                  type="foreground"
                  style={[
                    styles.searchBarContainer,
                    { backgroundColor: theme.foreground },
                  ]}
                >
                  <TextInput
                    style={styles.input}
                    value={search}
                    onChangeText={setSearch}
                    placeholder="Pesquisar planta..."
                    placeholderTextColor={theme.subTitle}
                    onSubmitEditing={() => fetchData(search)}
                  />
                </ThemedView>

                <TouchableOpacity
                  style={styles.filterContainer}
                  onPress={() => {
                    Keyboard.dismiss();
                    fetchData(search);
                  }}
                >
                  <Icon name="search" width={19} />
                </TouchableOpacity>

                <Popover
                  placement={PopoverPlacement.BOTTOM}
                  popoverStyle={[
                    styles.filterPopoverContaier,
                    { backgroundColor: theme.background },
                  ]}
                  backgroundStyle={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }}
                  from={
                    <TouchableOpacity style={styles.filterContainer}>
                      <Icon name="filter" width={30} height={30} />
                    </TouchableOpacity>
                  }
                >
                  <FilterCheckBox
                    isChecked={edibleFilter}
                    setChecked={() => setEdibleFilter(!edibleFilter)}
                    text="Comestivel"
                  />
                  <FilterCheckBox
                    isChecked={indoorFilter}
                    setChecked={() => setIndoorFilter(!indoorFilter)}
                    text="Ambientes internos"
                  />
                  <FilterCheckBox
                    isChecked={poisonousFilter}
                    setChecked={() => setPoisonousFilter(!poisonousFilter)}
                    text="Excluir plantas venenosas"
                  />

                  <FilterPicker
                    label="Exposição solar"
                    value={sunlightFilter}
                    onValueChange={setSunlightFilter}
                    items={[
                      { label: "Sol pleno", value: "full_sun" },
                      { label: "Sol a meia sombra", value: "sun-part_shade" },
                      { label: "Meia sombra", value: "part_shade" },
                      { label: "Sombra total", value: "full_shade" },
                      { label: "-----", value: null },
                    ]}
                    theme={theme}
                  />

                  <FilterPicker
                    label="Rega"
                    value={wateringFilter}
                    onValueChange={setWateringFilter}
                    items={[
                      { label: "Frequente", value: "frequent" },
                      { label: "Média", value: "average" },
                      { label: "Mínima", value: "minimum" },
                      { label: "-----", value: null },
                    ]}
                    theme={theme}
                  />
                </Popover>
              </View>

              {loading ? (
                <View
                  style={{
                    height: 200,
                    justifyContent: "center",
                    alignItems: "center",
                  }}
                >
                  <ActivityIndicator size={30} color={theme.primary} />
                </View>
              ) : searched && data?.length === 0 ? (
                <View
                  key="no-results"
                  style={{
                    height: 200,
                    justifyContent: "center",
                    alignItems: "center",
                    paddingHorizontal: 20,
                  }}
                >
                  <ThemedText
                    type="text"
                    style={{ textAlign: "center", color: theme.subTitle }}
                  >
                    Nenhum resultado encontrado.
                  </ThemedText>
                </View>
              ) : (
                <View
                  key="plant-list"
                  style={{
                    marginBottom: 300,
                    borderBottomWidth: data.length > 5 ? 1 : 0,
                    borderColor: theme.foreground,
                  }}
                >
                  <LinearGradient
                    colors={[theme.background, "transparent"]}
                    style={styles.topGradient}
                    pointerEvents="none"
                  />

                  <BottomSheetFlatList
                    data={data}
                    showsVerticalScrollIndicator={false}
                    extraData={theme}
                    contentContainerStyle={{ paddingBottom: 50 }}
                    renderItem={({ item }) => (
                      <NewPlantItem
                        data={item}
                        onPress={() => selectPlant(item)}
                        currentTheme={theme}
                      />
                    )}
                  />
                </View>
              )}
            </>
          ) : detailLoading ? (
            <View style={{ marginTop: 250 }}>
              <ActivityIndicator size="large" color={theme.primary} />
            </View>
          ) : (
            <PlantDetails
              data={plantData}
              onPress={startTrail}
              onClose={closePlantDetails}
              loading={startTrailLoading}
              theme={theme}
            />
          )}
        </View>
      </BottomSheetModal>
    </>
  );
}
