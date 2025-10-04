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

import { FontAwesome6, MaterialIcons } from "@expo/vector-icons";
import ThemedText from "../../components/themedComponents/ThemedText";
import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";

import SettingsModal from "../../components/modals/settingsModal/SettingsModal";
import { useAuth } from "../../contexts/AuthContext";
import { getTrails, getUserTrails } from "../../../services/trailService";
import { getPlant, getSuggestedPlants } from "../../../services/plantService";
import PlantItem from "../../components/plantItem/PlantItem";
import SuggestedPlantItem from "../../components/suggestedPlantItem/SuggestedPlantItem";
import PlantDetails from "../../components/plantDetails/PlantDetails";
import PlantModal from "../../components/modals/plantModal/PlantModal";
import { getArticlesByGenre } from "../../../services/databaseService";
import ArticleItem from "../../components/articleItem/ArticleItem";
import TrailModal from "../../components/modals/trailModal/TrailModal";
import ArticleModal from "../../components/modals/articleModal/ArticleModal";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import AutoTooltip from "../../components/autoTooltip/AutoTooltip";
import { LinearGradient } from "expo-linear-gradient";
import { MotiView } from "moti";

export default function Plants() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const [tooltipKey, setTooltipKey] = useState(0);

  const navigation = useNavigation();

  const [shouldHide, setShouldHide] = useState(false);

  const [expandTrials, setExpandTrials] = useState(false);
  const [refreshing, setRefreshing] = useState(false);

  //modal
  const settingsModalRef = useRef<BottomSheetModal>(null);
  const snapPoints = useMemo(() => ["40%"], []);

  const handlePresentModalPress = useCallback(() => {
    settingsModalRef.current?.present();
  }, []);

  const [trails, setTrails] = useState(null);

  const [selectedPlant, setSelectedPlant] = useState(null);
  const [suggestedPlants, setSuggestedPlants] = useState(null);
  const [suggestionsLoading, setSuggestionsLoading] = useState(false);

  const [articles, setArticles] = useState([]);
  const [expandArticles, setExpandArticles] = useState(false);
  const [selectedArticle, setSelectedArticle] = useState("");
  const [selectedTrail, setSelectedTrail] = useState("");

  const [search, setSearch] = useState("");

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

  const articleModalRef = useRef<BottomSheetModal>(null);
  const articleSnapPoints = useMemo(() => ["40%"], []);
  const [articlesLoading, setArticlesLoading] = useState(false);

  const handlePresentArticleModal = useCallback((item) => {
    articleModalRef.current?.present();
    setSelectedArticle(item);
  }, []);

  const plantDetailsModalRef = useRef<BottomSheetModal>(null);
  const plantDetailsSnapPoints = useMemo(() => ["50%", "80%"], []);

  const handlePresentPlantDetails = useCallback(() => {
    plantDetailsModalRef.current?.present();
  }, []);
  async function selectPlant(item) {
    setSelectedPlant(item); // atualiza state
    handlePresentPlantDetails(); // abre o modal
  }

  async function fetchTrails() {
    if (!user?.id) return;

    const result = await getUserTrails(user?.id);

    //colocando em ordem de data de rega
    if (result && result.length > 0) {
      const sortedTrails = result.sort((a, b) => {
        const dateA = new Date(a.next_watering);
        const dateB = new Date(b.next_watering);

        return dateA.getTime() - dateB.getTime();
      });

      setTrails(sortedTrails);
    } else {
      setTrails(result);
    }
  }

  async function fetchSuggestedPlants() {
    if (!user?.id) return;

    setSuggestionsLoading(true);

    const result = await getSuggestedPlants(user?.id);

    let plantsTemp = [];

    for (const id of result?.plants_id) {
      const plantDetail = await getPlant(id);
      plantsTemp.push(plantDetail);
    }

    setSuggestedPlants(plantsTemp);
    setSuggestionsLoading(false);
  }

  async function fetchArticles() {
    if (!user?.id) return;
    setArticlesLoading(true);
    const result = await getArticlesByGenre("planting");
    setArticles(result);
    console.log(articles);
    setArticlesLoading(false);
  }

  useEffect(() => {
    fetchSuggestedPlants();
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
      <SettingsModal ref={settingsModalRef} snapPoints={snapPoints} />

      <HeaderIcons onPress={handlePresentModalPress} />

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

        <AutoTooltip key={`${tooltipKey}-0`} message="Expandir plantas" />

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
            <ThemedText type="title">Suas plantas</ThemedText>

            <TouchableOpacity onPress={() => setExpandTrials(!expandTrials)}>
              {expandTrials ? (
                <MaterialIcons
                  name="expand-less"
                  size={30}
                  color={theme.title}
                />
              ) : (
                <MaterialIcons
                  name="expand-more"
                  size={30}
                  color={theme.title}
                />
              )}
            </TouchableOpacity>
          </View>
          <View style={styles.titleContainer}>
            <ThemedText type="subtitle">Regar</ThemedText>
            <ThemedText type="subtitle">Nome da Planta </ThemedText>
          </View>

          {expandTrials ? (
            <>
              {trails?.map((data, index) => (
                <MotiView
                  key={data?.id}
                  from={{ opacity: 0, translateY: 10 }}
                  animate={{ opacity: 1, translateY: 0 }}
                  transition={{
                    type: "timing",
                    duration: 300,
                    delay: index * 80,
                  }}
                >
                  <PlantItem
                    index={index}
                    item={data}
                    data={data}
                    key={index}
                    onChange={() => {}}
                  />
                </MotiView>
              ))}

              <ThemedText style={{ marginVertical: 10 }}>
                Suas plantas chegeram ao fim...
              </ThemedText>
            </>
          ) : (
            <>
              {trails?.slice(0, 3).map((data, index) => (
                <MotiView
                  key={data?.id}
                  from={{ opacity: 0, translateY: 10 }}
                  animate={{ opacity: 1, translateY: 0 }}
                  transition={{
                    type: "timing",
                    duration: 300,
                    delay: index * 80,
                  }}
                >
                  <PlantItem
                    key={index}
                    index={index}
                    item={data}
                    data={data}
                    onChange={() => {}}
                  />
                </MotiView>
              ))}
            </>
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
          <View style={[styles.titleContainer, { marginTop: 15 }]}>
            <ThemedText type="title">Recomendações de plantio</ThemedText>
          </View>
          {suggestionsLoading ? (
            <View style={styles.suggestionsPlaceholderContainer}>
              <ActivityIndicator size={20} color={theme.primary} />
            </View>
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
                data={suggestedPlants}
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
                    <SuggestedPlantItem
                      data={item}
                      onPress={() => selectPlant(item)} // chama função da tela
                    />
                  </MotiView>
                )}
                horizontal={true}
                showsHorizontalScrollIndicator={false}
                keyExtractor={(item) => String(item?.id)}
              />
            </View>
          )}
        </MotiView>

        <AutoTooltip
          key={`${tooltipKey}-1`}
          message="Expandir artigos"
          top={580}
        />

        <MotiView
          from={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{
            type: "timing",
            duration: 500,
            delay: 400, // Atraso para aparecer depois dos lembretes
          }}
        >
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
