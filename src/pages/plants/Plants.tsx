import React, {
  useState,
  useRef,
  useCallback,
  useMemo,
  useEffect,
} from "react";

import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  FlatList,
  Button,
  Alert,
  RefreshControl,
} from "react-native";
import { BottomSheetModal } from "@gorhom/bottom-sheet";

import HeaderIcons from "../../components/headerIcons/HeaderIcons";
import ThemedView from "../../components/themedComponents/ThemedView";
import HeaderTitle from "../../components/headerTitle/HeaderTitle";
import SearchBar from "../../components/searchBar/SearchBar";
import TrailItem from "../../components/trailItem/TrailItem";

import { FontAwesome6, Entypo } from "@expo/vector-icons";
import ThemedText from "../../components/themedComponents/ThemedText";
import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";

import { getTrilhas, getLembretes } from "../../../dbTemp";
import ReminderItem from "../../components/reminderItem/ReminderItem";
import SettingsModal from "../../components/modals/settingsModal/SettingsModal";
import { useAuth } from "../../contexts/AuthContext";
import { getTrails, getUserTrails } from "../../../services/trailService";
import { getPlant, getSuggestedPlants } from "../../../services/plantService";
import PlantItem from "../../components/plantItem/PlantItem";
import SuggestedPlantItem from "../../components/suggestedPlantItem/SuggestedPlantItem";
import PlantDetails from "../../components/plantDetails/PlantDetails";

export default function Plants() {
  const { theme } = useTheme();
  const { user } = useAuth();

  const [expandTrials, setExpandTrials] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  //modal
  const settingsModalRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ["40%"], []);

  const handlePresentModalPress = useCallback(() => {
    settingsModalRef.current?.present();
  }, []);

  const [trails, setTrails] = useState(null);



  const plantDetailsModalRef = useRef<BottomSheetModal>(null);
  const plantDetailsSnapPoints = useMemo(() => ["50%", "80%"], []);
  const [selectedPlant, setSelectedPlant] = useState(null);
  const [suggestedPlants, setSuggestedPlants] = useState(null);

  const handlePresentPlantDetails = useCallback(() => {
    plantDetailsModalRef.current?.present();
  }, []);

  async function selectPlant(item) {
    try {
      const plantData = await getPlant(item.plant_id); // busca os dados
      if (!plantData || plantData.length === 0) return;

      setSelectedPlant(plantData); // atualiza state

      plantDetailsModalRef.current?.present(); // abre o modal
    } catch (err) {
      console.log("Erro ao buscar planta:", err);
    }
  }

  async function fetchTrails() {
      if (!user?.id) return;

      const result = await getUserTrails(user.id);
      setTrails(result);
    }

    fetchTrails();

  async function fetchSuggestedPlants() {
      if (!user?.id) return;

      const result = await getSuggestedPlants(user.id);
      console.log("sugestions", result);
      setSuggestedPlants(result);
    }

  useEffect(() => {
    
    fetchTrails();
    fetchSuggestedPlants();
  }, [user?.id]);

  const onRefresh = useCallback(async () => {
      setRefreshing(true);
      await fetchTrails();
      await fetchTrails();
      setRefreshing(false);
    }, []);

  return (
    <ThemedView>
      <SettingsModal ref={settingsModalRef} snapPoints={snapPoints} />

      <HeaderIcons onPress={handlePresentModalPress} />

      <ScrollView
        contentContainerStyle={{ paddingBottom: 150 }}
                showsVerticalScrollIndicator={false}
                refreshControl={
                  <RefreshControl
                    refreshing={refreshing}
                    onRefresh={onRefresh}
                    colors={[theme.primary]}
                    progressBackgroundColor={theme.foreground}
                  />
                }
      >
        <HeaderTitle
          title={"Olá, " + user?.name}
          subtitle="Lorem Ipsum is simply dummy text"
        />
        <SearchBar />

        <View style={styles.titleContainer}>
          <ThemedText type="title">Suas plantas</ThemedText>

          <TouchableOpacity onPress={() => setExpandTrials(!expandTrials)}>
            <FontAwesome6 name="expand" size={20} color={theme.title} />
          </TouchableOpacity>
        </View>
        <View style={styles.titleContainer}>
          <ThemedText type="subtitle">Regar</ThemedText>
          <ThemedText type="subtitle">Nome da Planta </ThemedText>
        </View>

        {expandTrials ? (
          <>
            {trails?.map((data, index, item) => (
              <PlantItem
                index={index}
                item={item}
                data={data}
                onChange={() => {}}
              />
            ))}

            <ThemedText>Suas plantas chegeram ao fim...</ThemedText>
          </>
        ) : (
          <>
            {trails?.slice(0, 3).map((data, index) => (
              <PlantItem
                key={index}
                index={index}
                item={data}
                data={data}
                onChange={() => {}}
              />
            ))}
          </>
        )}

        <View style={styles.titleContainer}>
          <ThemedText type="title">Recomendações de plantio</ThemedText>
        </View>

        <FlatList
          data={suggestedPlants}
          renderItem={({ item }) => (
            <SuggestedPlantItem
              data={item}
              horizontal={true}
              onPress={() => selectPlant(item)} // chama função da tela
            />
          )}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => String(item.id)}
        />

        <BottomSheetModal ref={plantDetailsModalRef} snapPoints={["50%"]}>
          {selectedPlant && (
            <PlantDetails
              data={selectedPlant}
              onClose={() => plantDetailsModalRef.current?.dismiss()}
              onPress={undefined}
            />
          )}
        </BottomSheetModal>
      </ScrollView>
    </ThemedView>
  );
}
