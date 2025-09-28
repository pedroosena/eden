import { View, Text, TouchableOpacity } from "react-native";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import ThemedView from "../../components/themedComponents/ThemedView";
import styles from "./styles";
import ThemedText from "../../components/themedComponents/ThemedText";
import { useTheme } from "../../contexts/ThemeContext";
import colors from "../../../constants/colors";
import { useAuth } from "../../contexts/AuthContext";
import { getPlant, getSuggestedPlants } from "../../../services/plantService";
import NewPlantItem from "../../components/newPlantItem/NewPlantItem";
import { FlatList } from "react-native-gesture-handler";
import Icon from "../../../assets/icons";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import PlantModal from "../../components/modals/plantModal/PlantModal";
import { StackActions, useNavigation } from "@react-navigation/native";

export default function QuizResults() {
  const { theme } = useTheme();
  const { user } = useAuth();

  const navigation = useNavigation();

  const [plants, setPlants] = useState();
  const [selectedPlant, setSelectedPlant] = useState(null);

  // modal de plantas sugeridas
  const plantDetailsModalRef = useRef<BottomSheetModal>(null);
  const plantDetailsSnapPoints = useMemo(() => ["50%", "80%"], []);

  const handlePresentPlantDetails = useCallback(() => {
    plantDetailsModalRef.current?.present();
  }, []);

  async function selectPlant(item) {
    setSelectedPlant(item); // atualiza state
    handlePresentPlantDetails(); // abre o modal
  }

  useEffect(() => {
    async function fetchPlants() {
      const suggestedPlantsIds = await getSuggestedPlants(user?.id);

      let plantsTemp = [];

      for (const id of suggestedPlantsIds?.plants_id) {
        const plantDetail = await getPlant(id);
        plantsTemp.push(plantDetail);
      }

      setPlants(plantsTemp);
    }

    fetchPlants();
  }, []);

  return (
    <ThemedView style={styles.container}>
      <PlantModal
        ref={plantDetailsModalRef}
        snapPoints={plantDetailsSnapPoints}
        data={selectedPlant}
      />

      <ThemedText type="title" color={theme.primary}>
        Quiz Inicial!
      </ThemedText>
      <ThemedText type="subtitle" style={{ marginBottom: 10 }}>
        Aqui está! Com base nas suas respostas ao quiz, essas são as plantqas
        perfeitas para você!
      </ThemedText>

      <ThemedText type="text" color={colors.green} style={{ marginBottom: 20 }}>
        Clique no card para iniciar sua horta!
      </ThemedText>

      <FlatList
        data={plants}
        renderItem={({ item }) => (
          <NewPlantItem data={item} onPress={() => selectPlant(item)} currentTheme={theme} />
        )}
        showsVerticalScrollIndicator={false}
        keyExtractor={(item) => String(item?.id)}
        style={styles.plantList}
      />

      <TouchableOpacity
        style={[styles.button]}
        onPress={() => {
          navigation.dispatch(StackActions.replace("HomeTabs"));
        }}
      >
        <ThemedText style={{ color: "#fff" }} type="text">
          Ver mais tarde
        </ThemedText>
        <Icon name="arrowRight" height={20} width={20} />
      </TouchableOpacity>
    </ThemedView>
  );
}
