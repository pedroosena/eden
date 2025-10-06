import React, {
  useState,
  useRef,
  useCallback,
  useMemo,
  useEffect,
} from "react";

import {
  View,
  ScrollView,
  TouchableOpacity,
  FlatList,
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
import { MotiView } from "moti";

import ReminderItem from "../../components/reminderItem/ReminderItem";
import SettingsModal from "../../components/modals/settingsModal/SettingsModal";
import { useAuth } from "../../contexts/AuthContext";
import { getUserTrails } from "../../../services/trailService";
import TrailModal from "../../components/modals/trailModal/TrailModal";
import colors from "../../../constants/colors";
import { getReminders } from "../../../services/reminderService";
import { daysDifference } from "../../utils/date";
import ReminderModal from "../../components/modals/reminderModal/ReminderModal";
import SuggestedPlantItem from "../../components/suggestedPlantItem/SuggestedPlantItem";
import { getPlant, getSuggestedPlants } from "../../../services/plantService";

import PlantModal from "../../components/modals/plantModal/PlantModal";
import Popover, { PopoverPlacement } from "react-native-popover-view";
import { useNavigation, useFocusEffect } from "@react-navigation/native";
import AutoTooltip from "../../components/autoTooltip/AutoTooltip";
import { LinearGradient } from "expo-linear-gradient";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Home() {
  const { theme } = useTheme();
  const { user } = useAuth();
  const navigation = useNavigation();

  const insets = useSafeAreaInsets();
  const [shouldHide, setShouldHide] = useState(false);
  const [tooltipKey, setTooltipKey] = useState(0);

  const [trails, setTrails] = useState([]);
  const [expandTrials, setExpandTrials] = useState(false);
  const [selectedTrail, setSelectedTrail] = useState("");

  const [reminders, setReminders] = useState([]);
  const [selectedReminder, setSelectedReminder] = useState("");
  const [reminderFilter, setReminderFilter] = useState<
    null | "High" | "Medium" | "Low"
  >(null);
  const reminderPopoverRef = useRef(null);

  const [selectedPlant, setSelectedPlant] = useState(null);
  const [suggestedPlants, setSuggestedPlants] = useState(null);

  const [refreshing, setRefreshing] = useState(false);
  const [trailsLoading, setTrailsLoading] = useState(false);
  const [remindersLoading, setRemindersLoading] = useState(false);

  const [search, setSearch] = useState("");

  function calculateReminderPriority(timestamp: string) {
    const difference = daysDifference(timestamp);

    if (difference < 0) {
      return "High";
    } else if (difference === 0) {
      return "Medium";
    } else {
      return "Low";
    }
  }

  const filteredReminders = useMemo(() => {
    if (!reminderFilter) return reminders;
    return reminders.filter(
      (item) => calculateReminderPriority(item.date) === reminderFilter
    );
  }, [reminders, reminderFilter]);

  const settingsModalRef = useRef<BottomSheetModal>(null);
  const settingsSnapPoints = useMemo(() => ["40%"], []);

  const handlePresentSettingsModal = useCallback(() => {
    settingsModalRef.current?.present();
  }, []);

  //modal de lembretes
  const reminderModalRef = useRef<BottomSheetModal>(null);
  const reminderSnapPoints = useMemo(() => ["35%"], []);

  const handlePresentReminderModal = useCallback(() => {
    reminderModalRef.current?.present();
  }, []);

  function selectReminder(item) {
    handlePresentReminderModal();
    setSelectedReminder(item);
  }

  async function concludeReminder() {
    await fetchTrails();
    await fetchReminders();
  }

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
    setSelectedPlant(item); // atualiza state
    handlePresentPlantDetails(); // abre o modal
  }

  //buscar trilhas
  async function fetchTrails() {
    if (!user?.id) return;
    setTrailsLoading(true);
    const result = await getUserTrails(user?.id);
    setTrails(result);
    setTrailsLoading(false);
  }

  //buscar lembretes
  async function fetchReminders() {
    if (!user?.id) return;
    setRemindersLoading(true);
    const result = await getReminders();
    setReminders(result);
    console.log(result);
    setRemindersLoading(false);
  }

  //buscar plantas sugeridas
  async function fetchSuggestedPlants() {
    if (!user?.id) return;

    const result = await getSuggestedPlants(user?.id);

    if (!result?.plants_id || result.plants_id.length === 0) {
      setSuggestedPlants([]);
      return;
    }

    const plantPromises = result.plants_id.map((id) => getPlant(id));

    //Usa Promise.all para executar todas as Promises em paralelo
    try {
      const plantsTemp = await Promise.all(plantPromises);

      setSuggestedPlants(
        plantsTemp.filter((plant) => plant !== null && plant !== undefined)
      );
    } catch (error) {
      console.error(
        "Erro ao buscar detalhes das plantas com Promise.all:",
        error
      );
      // Em caso de erro, você pode optar por limpar ou manter o estado atual
      setSuggestedPlants([]);
    }
  }

  useEffect(() => {
    fetchSuggestedPlants();
    fetchReminders();
    fetchTrails();
  }, [user?.id]);

  //atualizar quando puxar pra cima
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    fetchTrails();
    fetchReminders();
    fetchSuggestedPlants();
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

      <TrailModal
        ref={trailModalRef}
        snapPoints={trailSnapPoints}
        data={selectedTrail}
        onDismiss={onRefresh}
      />
      <ReminderModal
        ref={reminderModalRef}
        snapPoints={reminderSnapPoints}
        data={selectedReminder}
        onFinish={concludeReminder}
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
            <ThemedText type="title">Trilhas iniciadas</ThemedText>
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
          {/* <AutoTooltip key={`${tooltipKey}-0`} message="Expandir trilhas" /> */}
          {trailsLoading ? (
            <View style={styles.trailPlaceholderContainer}>
              <ActivityIndicator size={20} color={theme.primary} />
            </View>
          ) : trails?.length === 0 ? (
            <ThemedView
              type="foreground"
              style={styles.trailPlaceholderContainer}
            >
              <ThemedText>Sem trilhas iniciadas</ThemedText>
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
            delay: 300, // Atraso para aparecer depois das trilhas
          }}
        >
          {/* <AutoTooltip
            key={`${tooltipKey}-1`}
            message="Expandir artigos"
            top={290}
          /> */}

          <View style={styles.titleContainer}>
            <ThemedText type="title">Seus lembretes</ThemedText>
            <Popover
              placement={PopoverPlacement.BOTTOM}
              ref={reminderPopoverRef}
              popoverStyle={[
                styles.remindersPopoverContaier,
                { backgroundColor: theme.background },
              ]}
              backgroundStyle={{ backgroundColor: "rgba(0, 0, 0, 0.3)" }}
              from={
                <TouchableOpacity onPress={() => {}}>
                  <Entypo
                    name="dots-three-vertical"
                    size={20}
                    color={theme.title}
                  />
                </TouchableOpacity>
              }
            >
              <ThemedView
                type="foreground"
                style={[
                  styles.reminderFilterContainer,
                  {
                    backgroundColor:
                      reminderFilter === "High"
                        ? theme.brown
                        : theme.foreground,
                  },
                ]}
              >
                <TouchableOpacity
                  onPress={() => {
                    reminderFilter == "High"
                      ? setReminderFilter(null)
                      : setReminderFilter("High");
                    //reminderPopoverRef?.current?.requestClose()
                  }}
                >
                  <ThemedText
                    type="text"
                    style={{
                      color: reminderFilter == "High" ? "#fff" : theme.title,
                    }}
                  >
                    Alta
                  </ThemedText>
                </TouchableOpacity>
              </ThemedView>

              <ThemedView
                type="foreground"
                style={[
                  styles.reminderFilterContainer,
                  {
                    backgroundColor:
                      reminderFilter === "Medium"
                        ? colors.yellow
                        : theme.foreground,
                  },
                ]}
              >
                <TouchableOpacity
                  onPress={() => {
                    reminderFilter == "Medium"
                      ? setReminderFilter(null)
                      : setReminderFilter("Medium");
                    //reminderPopoverRef?.current?.requestClose()
                  }}
                >
                  <ThemedText
                    type="text"
                    style={{
                      color: reminderFilter == "Medium" ? "#fff" : theme.title,
                    }}
                  >
                    Média
                  </ThemedText>
                </TouchableOpacity>
              </ThemedView>

              <ThemedView
                type="foreground"
                style={[
                  styles.reminderFilterContainer,
                  {
                    backgroundColor:
                      reminderFilter === "Low"
                        ? colors.green
                        : theme.foreground,
                  },
                ]}
              >
                <TouchableOpacity
                  onPress={() => {
                    reminderFilter == "Low"
                      ? setReminderFilter(null)
                      : setReminderFilter("Low");
                    //reminderPopoverRef?.current?.requestClose()
                  }}
                >
                  <ThemedText
                    type="text"
                    style={{
                      color: reminderFilter == "Low" ? "#fff" : theme.title,
                    }}
                  >
                    Baixa
                  </ThemedText>
                </TouchableOpacity>
              </ThemedView>
            </Popover>
          </View>

          {remindersLoading ? (
            <View style={styles.trailPlaceholderContainer}>
              <ActivityIndicator size={20} color={theme.primary} />
            </View>
          ) : filteredReminders?.length === 0 ? (
            <ThemedView
              type="foreground"
              style={[styles.trailPlaceholderContainer, { height: 150 }]}
            >
              <ThemedText>Sem lembretes por enquanto!</ThemedText>
            </ThemedView>
          ) : (
            <FlatList
              data={filteredReminders}
              scrollEnabled={false}
              keyExtractor={(item) => item.id}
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
                  <ReminderItem
                    key={index}
                    item={item}
                    index={index}
                    priority={calculateReminderPriority(item.date)}
                    onPress={() => selectReminder(item)}
                  />
                </MotiView>
              )}
            />
          )}
        </MotiView>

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
            <ThemedText type="title">Recomendações de plantio</ThemedText>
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
        </MotiView>
      </ScrollView>
    </ThemedView>
  );
}
