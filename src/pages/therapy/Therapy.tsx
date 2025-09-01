import React, { useState } from "react";
import { View, ScrollView, TouchableOpacity, FlatList } from "react-native";
import HeaderIcons from "../../components/headerIcons/HeaderIcons";
import ThemedView from "../../components/themedComponents/ThemedView";
import HeaderTitle from "../../components/headerTitle/HeaderTitle";
import SearchBar from "../../components/searchBar/SearchBar";
import ThemedText from "../../components/themedComponents/ThemedText";
import { FontAwesome6 } from "@expo/vector-icons";
import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";
import TrailItem from "../../components/trailItem/TrailItem"; // Componente para 'Trilhas'
import PlantItem from '../../components/plantItem/PlantItem';// Novo componente para 'Artigos'
import ArticleItem from '../../components/articleItem/ArticleItem';

// Dados temporários para a tela de Hortoterapia
const getHortoterapiaData = () => ({
  trails: [
    { name: "Cacto", progress: 60, subtitle: "lorem ipsum dolor" },
    { name: "Lavanda", progress: 80, subtitle: "lorem ipsum dolor" },
    // Adicione mais trilhas conforme necessário
  ],
  plants: [
    { name: "Cacto", subtitle: "sub título longo", icon: "cactus" },
    { name: "Lavanda", subtitle: "sub título longo", icon: "lavender" },
    { name: "Tomate", subtitle: "sub título longo", icon: "tomato" },
    // Adicione mais plantas conforme necessário
  ],
  articles: [
    { title: "Horta sustentável na prática", subtitle: "Como começar?", progress: 60, type: "Artigo" },
    { title: "Benefícios da hortoterapia", subtitle: "Descubra como...", progress: 30, type: "Artigo" },
    // Adicione mais artigos conforme necessário
  ],
});

export default function Hortotherapy() {
  const { theme } = useTheme();
  const [expandTrails, setExpandTrails] = useState(false);
  const [expandArticles, setExpandArticles] = useState(false);
  
  const { trails, plants, articles } = getHortoterapiaData();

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
        {/* O título e o botão devem ser irmãos dentro da View */}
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
            keyExtractor={(item) => String(item.name)}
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
          keyExtractor={(item) => String(item.name)}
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