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
  ActivityIndicator,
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

import SettingsModal from "../../components/modals/settingsModal/SettingsModal";
import { useAuth } from "../../contexts/AuthContext";
import {
  getUserTrails,
  getUserTrailsByGenre,
} from "../../../services/trailService";
import TrailModal from "../../components/modals/trailModal/TrailModal";

import { getPlant, getSuggestedPlants } from "../../../services/plantService";

import PlantDetails from "../../components/plantDetails/PlantDetails";
import PlantModal from "../../components/modals/plantModal/PlantModal";
import {
  getArticles,
  getArticlesByGenre,
  getPlants,
} from "../../../services/databaseService";
import ArticleItem from "../../components/articleItem/ArticleItem";
import ArticleModal from "../../components/modals/articleModal/ArticleModal";
import TherapyPlantItem from "../../components/therapyPlantItem/TherapyPlantItem";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import AutoTooltip from "../../components/autoTooltip/AutoTooltip";
import { LinearGradient } from "expo-linear-gradient";
import { MotiView } from "moti";

export default function Sustainability() {
  const [tooltipKey, setTooltipKey] = useState(0);
  const { theme } = useTheme();
  const { user } = useAuth();

  const navigation = useNavigation();

  const [trails, setTrails] = useState([]);
  const [expandTrials, setExpandTrials] = useState(false);
  const [selectedTrail, setSelectedTrail] = useState("");

  const [articles, setArticles] = useState([]);
  const [expandArticles, setExpandArticles] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState("");

  const [search, setSearch] = useState("");

  const articleModalRef = useRef<BottomSheetModal>(null);
  const articleSnapPoints = useMemo(() => ["40%"], []);

  const handlePresentArticleModal = useCallback((item) => {
    articleModalRef.current?.present();
    setSelectedArticle(item);
  }, []);

  const [selectedPlant, setSelectedPlant] = useState(null);
  const [plants, setPlants] = useState(null);

  const [refreshing, setRefreshing] = useState(false);
  const [trailsLoading, setTrailsLoading] = useState(false);
  const [articlesLoading, setArticlesLoading] = useState(false);

  //modal de configurações
  const settingsModalRef = useRef<BottomSheetModal>(null);
  const settingsSnapPoints = useMemo(() => ["40%"], []);

  const handlePresentSettingsModal = useCallback(() => {
    settingsModalRef.current?.present();
  }, []);

  //modal de trilhas
  const trailModalRef = useRef<BottomSheetModal>(null);
  const trailSnapPoints = useMemo(() => ["40%", "80%"], []);

  const handlePresentTrailModal = useCallback(() => {
    trailModalRef.current?.present();
  }, []);

  function selectTrail(item) {
    handlePresentTrailModal();
    setSelectedTrail(item);
  }

  // modal de plantas sugeridas
  const plantDetailsModalRef = useRef<BottomSheetModal>(null);
  const plantDetailsSnapPoints = useMemo(() => ["50%", "80%"], []);

  const handlePresentPlantDetails = useCallback(() => {
    plantDetailsModalRef.current?.present();
  }, []);

  async function selectPlant(item) {
    try {
      const plantData = await getPlant(item.id); // busca os dados
      if (!plantData || plantData.length === 0) return;

      setSelectedPlant(plantData); // atualiza state
      handlePresentPlantDetails(); // abre o modal
    } catch (err) {
      console.log("Erro ao buscar planta:", err);
    }
  }

  //buscar trilhas
  async function fetchTrails() {
    if (!user?.id) return;
    setTrailsLoading(true);
    const result = await getUserTrailsByGenre(user.id, "medicinal");
    setTrails(result);
    setTrailsLoading(false);
  }

  //buscar plantas sugeridas
  async function fetchPlants() {
    if (!user?.id) return;
    const result = await getPlants(user.id);

    setPlants(result);
  }

  async function fetchArticles() {
    if (!user?.id) return;
    setArticlesLoading(true);
    const result = await getArticlesByGenre("therapy");
    setArticles(result);
    console.log(articles);
    setArticlesLoading(false);
  }

  useEffect(() => {
    fetchPlants();
    fetchTrails();
    fetchArticles();
  }, [user?.id]);

  //atualizar quando puxar pra cima
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchTrails();
    await fetchArticles();
    setRefreshing(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      setTooltipKey((prevKey) => prevKey + 1);

      return () => {};
    }, [])
  );

  return (
    <ThemedView>
      <SettingsModal ref={settingsModalRef} snapPoints={settingsSnapPoints} />
      <ArticleModal
        ref={articleModalRef}
        snapPoints={articleSnapPoints}
        data={selectedArticle}
      />
      <TrailModal
        ref={trailModalRef}
        snapPoints={trailSnapPoints}
        data={selectedTrail}
      />
      <PlantModal
        ref={plantDetailsModalRef}
        snapPoints={plantDetailsSnapPoints}
        data={selectedPlant}
      />

      <HeaderIcons onPress={handlePresentSettingsModal} />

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
        <MotiView
          from={{ opacity: 0, translateY: -10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{
            type: "timing",
            duration: 500,
          }}
        >
          <HeaderTitle
            title={"Olá, " + user?.name}
            subtitle="Vamos cuidar da sua horta hoje?"
          />
        </MotiView>

        <MotiView
          from={{ opacity: 0, translateY: 10 }}
          animate={{ opacity: 1, translateY: 0 }}
          transition={{
            type: "timing",
            duration: 400,
            delay: 100, // Pequeno atraso para aparecer depois do título
          }}
        >
          <SearchBar
            value={search}
            onChangeText={setSearch}
            onPress={() => {
              navigation.navigate("Search", { search: search });
            }}
            onSubmit={() => {
              navigation.navigate("Search", { search: search });
            }}
          />
        </MotiView>

        <MotiView
          from={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "timing",
            duration: 500,
            delay: 200, // Atraso para aparecer depois da barra de pesquisa
          }}
        >
          <View style={styles.titleContainer}>
            <ThemedText type="title" style={{ width: "90%" }}>
              Trilhas medicinais iniciadas
            </ThemedText>
            <TouchableOpacity
              onPress={() =>
                trails?.length > 0 && setExpandTrials(!expandTrials)
              }
            >
              <FontAwesome6 name="expand" size={20} color={theme.title} />
            </TouchableOpacity>
          </View>
          <AutoTooltip key={`${tooltipKey}-0`} message="Expandir trilhas" />
          {trailsLoading ? (
            <View style={styles.trailPlaceholderContainer}>
              <ActivityIndicator size={20} color={theme.primary} />
            </View>
          ) : trails?.length === 0 ? (
            <ThemedView
              type="foreground"
              style={styles.trailPlaceholderContainer}
            >
              <ThemedText>Sem trilhas medicinais iniciadas</ThemedText>
            </ThemedView>
          ) : expandTrials ? (
            <>
              {trails.map((item, index) => (
                <TrailItem
                  key={index}
                  data={item}
                  horizontal={false}
                  onPress={() => selectTrail(item)}
                />
              ))}
              <ThemedText>Sua trilha chegou ao fim...</ThemedText>
            </>
          ) : (
            <View>
              <LinearGradient
                // Background Linear Gradient
                colors={[
                  "transparent",
                  "transparent",
                  "transparent",
                  "transparent",
                  "transparent",
                  theme.background,
                ]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 0 }}
                style={styles.trailsGradient}
                pointerEvents="none"
              />
              <FlatList
                data={trails}
                renderItem={({ item }) => (
                  <TrailItem
                    data={item}
                    horizontal={true}
                    onPress={() => selectTrail(item)}
                  />
                )}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => String(item.id)}
              />
            </View>
          )}
        </MotiView>

        <MotiView
          from={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "timing",
            duration: 500,
            delay: 300, // Atraso para aparecer depois das trilhas
          }}
        >
          <View style={styles.titleContainer}>
            <ThemedText type="title">
              Plantas terapêuticas e medicinais
            </ThemedText>
          </View>
          <View>
            <LinearGradient
              // Background Linear Gradient
              colors={[
                "transparent",
                "transparent",
                "transparent",
                "transparent",
                "transparent",
                theme.background,
              ]}
              start={{ x: 0, y: 0 }}
              end={{ x: 1, y: 0 }}
              style={styles.trailsGradient}
              pointerEvents="none"
            />
            <FlatList
              data={plants}
              renderItem={({ item, index }) => (
                <TherapyPlantItem
                  data={item}
                  index={index}
                  onPress={() => selectPlant(item)}
                />
              )}
              horizontal
              showsHorizontalScrollIndicator={false}
              keyExtractor={(item) => String(item.id)}
            />
          </View>
        </MotiView>

        <MotiView
          from={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "timing",
            duration: 500,
            delay: 400, // Atraso para aparecer depois das trilhas
          }}
        >
          {/* Seção de Artigos e Tutoriais */}
          <View style={styles.titleContainer}>
            <ThemedText type="title">Artigos e Tutoriais</ThemedText>
            <TouchableOpacity
              onPress={() => setExpandArticles(!expandArticles)}
            >
              <FontAwesome6 name="expand" size={20} color={theme.title} />
            </TouchableOpacity>
          </View>

          <AutoTooltip
            key={`${tooltipKey}-1`}
            message="Expandir artigos"
            top={470}
          />

          {expandArticles ? (
            <FlatList
              data={articles}
              keyExtractor={(item, index) =>
                item.id?.toString() || `article-${index}`
              }
              renderItem={({ item }) => (
                <ArticleItem
                  data={item}
                  onPress={() => handlePresentArticleModal(item)}
                />
              )}
              scrollEnabled={false}
              contentContainerStyle={{ marginBottom: 20 }}
            />
          ) : (
            articles
              .slice(0, 3)
              .map((item, index) => (
                <ArticleItem
                  key={index}
                  data={item}
                  onPress={() => handlePresentArticleModal(item)}
                />
              ))
          )}
        </MotiView>
      </ScrollView>
    </ThemedView>
  );
}
