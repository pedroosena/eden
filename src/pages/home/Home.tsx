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
import { getUserTrails } from "../../../services/trailService";
import TrailModal from "../../components/modals/trailModal/TrailModal";
import colors from "../../../constants/colors";

export default function Home() {
  const { theme } = useTheme();
  const { user } = useAuth();

  const [trails, setTrails] = useState([]);
  const [expandTrials, setExpandTrials] = useState(false);
  const [selectedTrail, setSelectedTrail] = useState("");

  const [refreshing, setRefreshing] = useState(false);

  const lembretes = getLembretes();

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

  //buscar trilhas

  async function fetchTrails() {
    if (!user?.id) return;

    const result = await getUserTrails(user.id);
    setTrails(result);
  }

  useEffect(() => {
    fetchTrails();
    console.log("trilhas", trails)
  }, [user?.id]);

  //atualizar quando puxar pra cima
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await fetchTrails();
    setRefreshing(false);
  }, []);

  return (
    <ThemedView>
      <SettingsModal ref={settingsModalRef} snapPoints={settingsSnapPoints} />
      <TrailModal
        ref={trailModalRef}
        snapPoints={trailSnapPoints}
        data={selectedTrail}
      />

      <HeaderIcons onPress={handlePresentSettingsModal} />

      <ScrollView
        contentContainerStyle={{ paddingBottom: 150 }}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} colors={[theme.primary]} progressBackgroundColor={theme.foreground}/>
        }
      >
        <HeaderTitle
          title={"Olá, " + user?.name}
          subtitle="Lorem Ipsum is simply dummy text"
        />
        <SearchBar />

        <View style={styles.titleContainer}>
          <ThemedText type="title">Trilhas iniciadas</ThemedText>
          <TouchableOpacity onPress={() => trails?.length > 0 && setExpandTrials(!expandTrials)}>
            <FontAwesome6 name="expand" size={20} color={theme.title} />
          </TouchableOpacity>
        </View>

        {trails?.length === 0  && 
          <ThemedView type="foreground" style={styles.trailPlaceholderContainer}>
            <ThemedText>Sem trilhas iniciadas</ThemedText>
          </ThemedView>
        }

        {expandTrials ? (
          <>
            {trails?.map((item, index) => (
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
          <FlatList
            data={trails}
            renderItem={({ item, index }) => (
              <TrailItem
                data={item}
                horizontal={true}
                onPress={() => selectTrail(item)}
              />
            )}
            horizontal={true}
            showsHorizontalScrollIndicator={false}
            keyExtractor={(item) => String(item.id)}
          />
        )}

        <View style={styles.titleContainer}>
          <ThemedText type="title">Seus lembretes</ThemedText>
          <TouchableOpacity onPress={() => {}}>
            <Entypo name="dots-three-vertical" size={20} color={theme.title} />
          </TouchableOpacity>
        </View>

        {lembretes.map((item, index) => (
          <ReminderItem
            key={index}
            item={item}
            index={index}
            onChange={() => {}}
          />
        ))}
      </ScrollView>
    </ThemedView>
  );
}
