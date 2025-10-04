import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ActivityIndicator,
  Image,
  FlatList,
} from "react-native";
import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";

import { useNavigation } from "@react-navigation/native";
import {
  searchArticles,
  searchSustainableTrails,
  searchTrails,
} from "../../../services/searchService";
import { useAuth } from "../../contexts/AuthContext";

import ThemedView from "../../components/themedComponents/ThemedView";
import ThemedText from "../../components/themedComponents/ThemedText";
import TrailItem from "../../components/trailItem/TrailItem";
import HeaderTitle from "../../components/headerTitle/HeaderTitle";
import SearchBar from "../../components/searchBar/SearchBar";

import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";
import { Ionicons } from "@expo/vector-icons";
import ArticleItem from "../../components/articleItem/ArticleItem";
import { BottomSheetModal } from "@gorhom/bottom-sheet";
import TrailModal from "../../components/modals/trailModal/TrailModal";
import { ScrollView } from "react-native-gesture-handler";
import ArticleModal from "../../components/modals/articleModal/ArticleModal";
import Icon from "../../../assets/icons";

export default function SearchScreen({ route }) {
  const { theme } = useTheme();
  const { user } = useAuth();

  const navigation = useNavigation();
  const [trails, setTrails] = useState();
  const [sustainableTrails, setSustainableTrails] = useState();
  const [articles, setArticles] = useState();

  const [loading, setLoading] = useState(false);
  const [selectedTrail, setSelectedTrail] = useState(null);
  const [selectedArticle, setSelectedArticle] = useState([null]);

  const [search, setSearch] = useState(route?.params?.search);

  //modal de trilhas
  const trailModalRef = useRef<BottomSheetModal>(null);
  const trailSnapPoints = useMemo(() => ["40%", "80%"], []);

  const handlePresentTrailModal = useCallback(() => {
    trailModalRef.current?.present();
  }, []);

  function selectTrail(item) {
    setSelectedTrail(item);
  }

  useEffect(() => {
    if (selectedTrail && selectedTrail.id) {
      handlePresentTrailModal();
    }
  }, [selectedTrail, handlePresentTrailModal]);

  //MODAL DOS ARTIGOS
  const articleModalRef = useRef<BottomSheetModal>(null);
  const articleSnapPoints = useMemo(() => ["70%", "80%"], []);

  const handlePresentArticleModal = useCallback(() => {
    articleModalRef.current?.present();
  }, []);

  function selectArticle(item) {
    setSelectedArticle(item);
  }

  useEffect(() => {
    if (selectedArticle && selectedArticle.id) {
      handlePresentArticleModal();
    }
  }, [selectedArticle, handlePresentArticleModal]);

  async function searchData(searchText) {
    setLoading(true);
    const trailResult = await searchTrails(searchText, user?.id);
    const sustainableResult = await searchSustainableTrails(
      searchText,
      user?.id
    );
    const articlesResult = await searchArticles(searchText);

    console.log("Trilhas sustentaveis pesquisadas: ", sustainableResult);
    console.log("Trilhas pesquisadas: ", trailResult);
    setTrails(trailResult);
    setSustainableTrails(sustainableResult);
    setArticles(articlesResult);
    setLoading(false);
  }

  useEffect(() => {
    let isActive = true;

    if (isActive) {
      searchData(route?.params?.search);
    }

    return () => {
      isActive = false;
    };
  }, [route?.params?.search]);

  return (
    <ThemedView style={styles.container}>
      <TrailModal
        ref={trailModalRef}
        snapPoints={trailSnapPoints}
        data={selectedTrail}
        onDismiss={() => setSelectedTrail(null)}
      />
      <ArticleModal
        ref={articleModalRef}
        snapPoints={articleSnapPoints}
        data={selectedArticle}
        onDismiss={() => setSelectedArticle(null)}
      />

      <View style={styles.headerIcons}>
        <TouchableOpacity onPress={() => navigation.goBack()}>
          <Ionicons name="arrow-back" size={35} color={theme.primary} />
        </TouchableOpacity>
        <Icon name="logo" color={theme.primary} />
      </View>
      <HeaderTitle
        title={"Olá, " + user?.name}
        subtitle="Veja os resultados da sua pesquisa"
      />

      <SearchBar
        value={search}
        onChangeText={setSearch}
        onPress={() => {
          searchData(search);
        }}
        onSubmit={() => searchData(search)}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 50 }}
      >
        {loading ? (
          <ActivityIndicator
            size="large"
            color={theme.primary}
            style={{ marginTop: 20 }}
          />
        ) : (
          <>
            {trails?.length === 0 &&
              sustainableTrails?.length === 0 &&
              articles?.length === 0 && <ThemedText>Sem resultados</ThemedText>}

            {/* Trilhas Iniciadas (Usando FlatList) */}
            {trails?.length > 0 && (
              <>
                <ThemedText type="title" style={{ marginBottom: 10 }}>
                  Trilhas iniciadas
                </ThemedText>
                <FlatList
                  data={trails}
                  keyExtractor={(item, index) =>
                    item.id?.toString() || index.toString()
                  }
                  renderItem={({ item }) => (
                    <TrailItem
                      data={item}
                      horizontal={false}
                      onPress={() => selectTrail(item)}
                    />
                  )}
                  // Seções vazias usam o FlatList
                  scrollEnabled={false}
                  contentContainerStyle={{ marginBottom: 20 }}
                />
              </>
            )}

            {/* Trilhas Sustentáveis (Usando FlatList) */}
            {sustainableTrails?.length > 0 && (
              <>
                <ThemedText type="title" style={{ marginBottom: 10 }}>
                  Trilhas sustentáveis
                </ThemedText>
                <FlatList
                  data={sustainableTrails}
                  keyExtractor={(item, index) =>
                    item.id?.toString() || `sust-${index}`
                  }
                  renderItem={({ item }) => (
                    <TrailItem
                      data={item}
                      horizontal={false}
                      onPress={() => selectTrail(item)}
                    />
                  )}
                  scrollEnabled={false}
                  contentContainerStyle={{ marginBottom: 20 }}
                />
              </>
            )}

            {/* Artigos e tutoriais (Usando FlatList) */}
            {articles?.length > 0 && (
              <>
                <ThemedText type="title" style={{ marginBottom: 10 }}>
                  Artigos e tutoriais
                </ThemedText>
                <FlatList
                  data={articles}
                  keyExtractor={(item, index) =>
                    item.id?.toString() || `article-${index}`
                  }
                  renderItem={({ item }) => (
                    <ArticleItem
                      data={item}
                      onPress={() => selectArticle(item)}
                    />
                  )}
                  scrollEnabled={false}
                  contentContainerStyle={{ marginBottom: 20 }}
                />
              </>
            )}
          </>
        )}
      </ScrollView>
    </ThemedView>
  );
}
