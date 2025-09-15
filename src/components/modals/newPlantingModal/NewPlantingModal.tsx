import {
  Pressable,
  Text,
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
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";

import Popover, { PopoverPlacement } from "react-native-popover-view";
import { Picker } from "@react-native-picker/picker";

import ThemedView from "../../themedComponents/ThemedView";
import ThemedText from "../../themedComponents/ThemedText";
import PlantDetails from "../../plantDetails/PlantDetails";
import NewPlantItem from "../../newPlantItem/NewPlantItem";
import NewPlantingSteps from "../../newPlantingSteps/NewPlantingSteps";

import { EvilIcons, Ionicons } from "@expo/vector-icons";
import styles from "./styles";
import { useTheme } from "../../../contexts/ThemeContext";

import perenual from "../../../../services/api";
import { perenualKey } from "../../../../services/api";

import testData from "../../../../teste.json";
import { useAuth } from "../../../contexts/AuthContext";

import {
  createTrail,
  finishTrail,
  updateTrail,
} from "../../../../services/trailService";
import { translateText } from "../../../../services/translateService";
import Icon from "../../../../assets/icons";
import FilterCheckBox from "../../filterCheckbox/FilterCheckBox";
import FilterPicker from "../../filterPicker/FilterPicker";
import { supabase } from "../../../lib/supabase";
import { getPlant } from "../../../../services/plantService";

export default function NewPlantingModal({ ref, snapPoints }) {
  const { theme } = useTheme();
  const { user } = useAuth();

  const [data, setData] = useState([]);
  const [plantData, setPlantData] = useState([null]);
  const [selectedPlantId, setSelectedPlantId] = useState(1);
  const [search, setSearch] = useState("");
  const [step, setStep] = useState(0);
  const [currentTrail, setCurrentTrail] = useState("");
  const [loading, setLoading] = useState(false);

  const [edibleFilter, setEdibleFilter] = useState(false);
  const [indoorFilter, setIndoorFilter] = useState(false);
  const [poisonousFilter, setPoisonousFilter] = useState(false);
  const [sunlightFilter, setSunlightFilter] = useState(null);
  const [wateringFilter, setWateringFilter] = useState(null);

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
    console.log(item.id);
  }

  function closePlantDetails() {
    setSelectedPlantId(null);
  }

  //buscar dados da pesquisa
  async function fetchData(search: string) {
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
      console.log(response.data.common_name);
      /*
      console.log(selectedPlantId)
      const plant = await getPlant(selectedPlantId);
      console.log(plant);
      
      if (plant == null) {
        console.log("testeteste")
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
        console.log(response.data.common_name);
      }
      else {
        setPlantData(plant)
        console.log("peguei do db")
      }*/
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

  const onClose = useCallback((index: number) => {
    if (index === -1) setStep(0);
  }, []);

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

  //STEPS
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

                {/*POPOVER DE FILTROS */}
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
                  />
                </Popover>
              </View>

              {/*FLATLIST COM O RESULTADO DA PESQUISA */}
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
              ) : (
                <BottomSheetFlatList
                  data={data}
                  showsVerticalScrollIndicator={false}
                  style={{ paddingBottom: 500 }}
                  renderItem={({ item }) => (
                    <NewPlantItem
                      data={item}
                      onPress={() => selectPlant(item)}
                    />
                  )}
                />
              )}
            </>
          ) : (
            /* DETALHES DA PLANTA */ <PlantDetails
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
