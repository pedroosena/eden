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

import { getPlant } from "../../../services/plantService";

import PlantModal from "../../components/modals/plantModal/PlantModal";
import {
  getArticlesByGenre,
  getPlants,
} from "../../../services/databaseService";
import ArticleItem from "../../components/articleItem/ArticleItem";
import ArticleModal from "../../components/modals/articleModal/ArticleModal";
import susteinabilityPlantItem from "../../components/susteinabilityPlantItem/susteinabilityPlantItem";
import { QuizItem } from "../../components/quizItem/QuizItem";
import colors from "../../../constants/colors";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import AutoTooltip from "../../components/autoTooltip/AutoTooltip";
import { LinearGradient } from "expo-linear-gradient";
import { MotiView } from "moti";

export default function Sustainability() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [tooltipKey, setTooltipKey] = useState(0);

  const navigation = useNavigation();

  const [shouldHide, setShouldHide] = useState(false);

  const [selectedGenre, setSelectedGenre] = useState<string>("susteinability");

  const genres: Record<string, string> = {
    Sustentabilidade: "susteinability",
    Agroflorestamento: "agroforestment",
    Agroecologia: "agroecology",
  };

  const [trails, setTrails] = useState([]);
  const [expandTrials, setExpandTrials] = useState(false);
  const [selectedTrail, setSelectedTrail] = useState(null);

  const [articles, setArticles] = useState([]);
  const [expandArticles, setExpandArticles] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState(null);

  const [selectedPlant, setSelectedPlant] = useState(null);
  const [plants, setPlants] = useState(null);

  const [refreshing, setRefreshing] = useState(false);
  const [trailsLoading, setTrailsLoading] = useState(false);
  const [articlesLoading, setArticlesLoading] = useState(false);
  const articleModalRef = useRef<BottomSheetModal>(null);
  const articleSnapPoints = useMemo(() => ["40%"], []);

  const [search, setSearch] = useState("");

  const handlePresentArticleModal = useCallback((item) => {
    articleModalRef.current?.present();
    setSelectedArticle(item);
  }, []);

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
    setSelectedTrail(item);
    handlePresentTrailModal();
  }

  // modal de plantas sugeridas
  const plantDetailsModalRef = useRef<BottomSheetModal>(null);
  const plantDetailsSnapPoints = useMemo(() => ["50%", "80%"], []);

  const handlePresentPlantDetails = useCallback(() => {
    plantDetailsModalRef.current?.present();
  }, []);

  async function selectPlant(item) {
    try {
      const plantData = await getPlant(item.plant_id); // busca os dados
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
    const result = await getUserTrailsByGenre(user.id, "sustainable");
    setTrails(result);
    setTrailsLoading(false);
  }

  //buscar plantas sugeridas
  async function fetchPlants() {
    if (!user?.id) return;
    const result = await getPlants(user.id);

    setPlants(result);
  }

  // async function fetchArticles() {
  //   if (!user?.id) return;
  //   setArticlesLoading(true);
  //   const result = await getArticlesByGenre('susteinability');
  //   setArticles(result);
  //   console.log(articles);
  //   setArticlesLoading(false);
  // }

  useEffect(() => {
    fetchArticles(selectedGenre);
  }, [selectedGenre]);

  const fetchArticles = async (genre: string) => {
    try {
      const data = await getArticlesByGenre(genre);
      setArticles(data || []);
    } catch (error) {
      console.error("Erro ao buscar artigos por gênero:", error);
    }
  };

  useEffect(() => {
    fetchPlants();
    fetchTrails();
    fetchArticles("susteinability");
  }, [user?.id]);

  //atualizar quando puxar pra cima
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchTrails();
    setSelectedGenre("susteinability");
    await fetchArticles(selectedGenre);
    setRefreshing(false);
  }, []);

  useFocusEffect(
    useCallback(() => {
      setTooltipKey((prevKey) => prevKey + 1);

      return () => {};
    }, [])
  );

  useFocusEffect(() => {
    setShouldHide(false);
    return () => {
      setShouldHide(true);
    };
  });

  if (shouldHide) {
    return null;
  }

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
              Trilhas sustentáveis iniciadas
            </ThemedText>
            <TouchableOpacity
              onPress={() =>
                trails?.length > 0 && setExpandTrials(!expandTrials)
              }
              style={{ paddingRight: 1 }}
            >
              <MotiView
                animate={{
                  scale: expandTrials ? 1.1 : 1,
                }}
                transition={{ type: "timing", duration: 150 }}
              >
                <FontAwesome6 name="expand" size={20} color={theme.title} />
              </MotiView>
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
              <ThemedText>Sem trilhas sustentáveis iniciadas</ThemedText>
            </ThemedView>
          ) : expandTrials ? (
            <>
              <FlatList
                data={trails}
                renderItem={({ item, index }) => (
                  <MotiView
                    key={item?.id}
                    from={{ opacity: 0, translateY: 10 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{
                      type: "timing",
                      duration: 300,
                      delay: index * 80,
                    }}
                  >
                    <TrailItem
                      data={item}
                      horizontal={false}
                      onPress={() => selectTrail(item)}
                    />
                  </MotiView>
                )}
                scrollEnabled={false}
                keyExtractor={(item) => String(item?.id)}
              />
              <ThemedText style={{ marginVertical: 10 }}>
                Sua trilha chegou ao fim...
              </ThemedText>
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
                renderItem={({ item, index }) => (
                  <MotiView
                    key={item?.id}
                    from={{ opacity: 0, translateY: 10 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{
                      type: "timing",
                      duration: 300,
                      delay: index * 80,
                    }}
                  >
                    <TrailItem
                      data={item}
                      horizontal={true}
                      onPress={() => selectTrail(item)}
                    />
                  </MotiView>
                )}
                horizontal
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => String(item?.id)}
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
            delay: 300, // Atraso para aparecer depois da barra de pesquisa
          }}
        >
          <AutoTooltip
            key={`${tooltipKey}-1`}
            message="Expandir artigos"
            top={300}
          />
          <View style={styles.titleContainer}>
            <ThemedText type="title">Artigos e Tutoriais</ThemedText>
            <TouchableOpacity
              onPress={() => setExpandArticles(!expandArticles)}
              style={{ paddingRight: 1 }}
            >
              <MotiView
                animate={{
                  scale: expandArticles ? 1.1 : 1,
                }}
                transition={{ type: "timing", duration: 150 }}
              >
                <FontAwesome6 name="expand" size={20} color={theme.title} />
              </MotiView>
            </TouchableOpacity>
          </View>

          <ScrollView
            style={{
              flexDirection: "row",
            }}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
          >
            <View
              style={{
                flexDirection: "row",
                justifyContent: "space-between",
                marginBottom: 20,
                // Recomendo adicionar um padding horizontal aqui para que o primeiro item não fique colado na borda
                paddingHorizontal: 15,
              }}
            >
              {Object.entries(genres).map(([label, value], index) => (
                // Usamos o index para criar um delay escalonado
                <MotiView
                  key={value} // A key foi movida para o MotiView
                  from={{ opacity: 0, translateX: 50 }} // Começa 50 unidades à direita
                  animate={{ opacity: 1, translateX: 0 }} // Desliza para a posição final (0)
                  transition={{
                    type: "timing",
                    duration: 400,
                    delay: 400 + index * 70, // Atraso progressivo (100ms de base + 70ms por item)
                  }}
                  style={{ marginRight: 10 }} // Adicionado margem para separar os botões (se necessário)
                >
                  <TouchableOpacity
                    style={[
                      styles.genreSelect,
                      selectedGenre === value && styles.genreSelected,
                    ]}
                    onPress={() => setSelectedGenre(value)}
                  >
                    <ThemedText
                      style={[
                        { fontSize: 12 },
                        selectedGenre === value && styles.genreSelectedText,
                      ]}
                    >
                      {label}
                    </ThemedText>
                  </TouchableOpacity>
                </MotiView>
              ))}
            </View>
          </ScrollView>

          {expandArticles ? (
            <>
              <FlatList
                data={articles}
                keyExtractor={(item, index) =>
                  item.id?.toString() || `article-${index}`
                }
                renderItem={({ item, index }) => (
                  <MotiView
                    key={item?.id}
                    from={{ opacity: 0, translateY: 10 }}
                    animate={{ opacity: 1, translateY: 0 }}
                    transition={{
                      type: "timing",
                      duration: 300,
                      delay: index * 80,
                    }}
                  >
                    <ArticleItem
                      data={item}
                      onPress={() => handlePresentArticleModal(item)}
                    />
                  </MotiView>
                )}
                scrollEnabled={false}
                contentContainerStyle={{ marginBottom: 20 }}
              />
              <ThemedText style={{ marginTop: 10 }}>
                Você chegou ao fim...
              </ThemedText>
            </>
          ) : (
            <FlatList
              data={articles.slice(0, 3)}
              keyExtractor={(item, index) =>
                item.id?.toString() || `article-${index}`
              }
              renderItem={({ item, index }) => (
                <MotiView
                  key={item?.id}
                  from={{ opacity: 0, translateY: 10 }}
                  animate={{ opacity: 1, translateY: 0 }}
                  transition={{
                    type: "timing",
                    duration: 300,
                    delay: index * 80,
                  }}
                >
                  <ArticleItem
                    data={item}
                    onPress={() => handlePresentArticleModal(item)}
                  />
                </MotiView>
              )}
              scrollEnabled={false}
              contentContainerStyle={{ marginBottom: 20 }}
            />
          )}
        </MotiView>
      </ScrollView>
    </ThemedView>
  );
}
