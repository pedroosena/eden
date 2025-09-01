import React, { useState, useEffect } from "react";
import { View, ScrollView, TouchableOpacity, FlatList, Text } from "react-native";
import HeaderIcons from "../../components/headerIcons/HeaderIcons";
import ThemedView from "../../components/themedComponents/ThemedView";
import HeaderTitle from "../../components/headerTitle/HeaderTitle";
import SearchBar from "../../components/searchBar/SearchBar";
import ThemedText from "../../components/themedComponents/ThemedText";
import { FontAwesome6 } from "@expo/vector-icons";
import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";
import TrailItem from "../../components/trailItem/TrailItem";
import PlantItem from '../../components/plantItem/PlantItem';
import ArticleItem from '../../components/articleItem/ArticleItem';

// Importe as funções de busca do seu serviço
import { getPlants } from "../../../services/databaseService";
import
import { useAuth } from '../../contexts/AuthContext';

export default function Hortotherapy() {
  const { theme } = useTheme();
  const { user } = useAuth(); // Obtém o usuário logado
  
  const [expandTrails, setExpandTrails] = useState(false);
  const [expandArticles, setExpandArticles] = useState(false);
  
  const [trails, setTrails] = useState<any[]>([]); 
  const [plants, setPlants] = useState<any[]>([]); 
  const [articles, setArticles] = useState<any[]>([]); 
  const [loading, setLoading] = useState(true);

  // Use useEffect para buscar os dados do Supabase
  useEffect(() => {
    const fetchData = async () => {
      try {
        const fetchedTrails = await getTrails();
        const fetchedPlants = await getPlants();
        let fetchedArticles: any[] = []; 

        if (user && user.id) {
          fetchedArticles = await getArticles(user.id);
        }
        
        setTrails(fetchedTrails);
        setPlants(fetchedPlants);
        setArticles(fetchedArticles);
      } catch (error) {
        console.error("Falha ao carregar dados", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [user]); // Adiciona a dependência 'user' para recarregar se o usuário mudar
  
  // Exibe uma tela de carregamento enquanto os dados são buscados
  if (loading) {
    return (
      <ThemedView style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Carregando dados...</Text>
      </ThemedView>
    );
  }

  return (
    <ThemedView>
      <HeaderIcons />
      <ScrollView
        contentContainerStyle={{ paddingBottom: 150 }}
        showsVerticalScrollIndicator={false}
      >
        <HeaderTitle title="Olá, Usuário!" subtitle="Lorem Ipsum is simply dummy text" />
        <SearchBar />

        {/* Seção de Trilhas de Hortoterapia */}
        <View style={styles.titleContainer}>
          <ThemedText type="title">Trilhas de Hortoterapia</ThemedText>
          <TouchableOpacity onPress={() => setExpandTrails(!expandTrails)}>
            <FontAwesome6 name="expand" size={20} color={theme.title} />
          </TouchableOpacity>
        </View>
        {expandTrails ? (
          <>
            {trails.map((item, index) => (
              <TrailItem key={index} data={item} horizontal={false} />
            ))}
          </>
        ) : (
          <FlatList
            data={trails}
            renderItem={({ item }) => <TrailItem data={item} horizontal={true} />}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => String(item.id)} // Use o id do item
          />
        )}

        {/* Seção de Plantas terapêuticas e medicinais */}
        <View style={styles.titleContainer}>
          <ThemedText type="title">Plantas terapêuticas e medicinais</ThemedText>
        </View>
        <FlatList
          data={plants}
          renderItem={({ item }) => <PlantItem data={item} />}
          horizontal={true}
          showsHorizontalScrollIndicator={false}
          keyExtractor={(item) => String(item.id)} // Use o id do item
          style={{ marginTop: 10 }}
        />

        {/* Seção de Artigos e Tutoriais */}
        <View style={styles.titleContainer}>
          <ThemedText type="title">Artigos e Tutoriais</ThemedText>
          <TouchableOpacity onPress={() => setExpandArticles(!expandArticles)}>
            <FontAwesome6 name="expand" size={20} color={theme.title} />
          </TouchableOpacity>
        </View>
        {expandArticles ? (
          <>
            {articles.map((item, index) => (
              <ArticleItem key={index} data={item} />
            ))}
          </>
        ) : (
          <>
            {articles.slice(0, 2).map((item, index) => (
              <ArticleItem key={index} data={item} />
            ))}
          </>
        )}
      </ScrollView>
    </ThemedView>
  );
}