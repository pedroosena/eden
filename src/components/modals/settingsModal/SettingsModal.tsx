import { View, Text, Pressable, Alert } from "react-native";
import React, { useCallback, useContext } from "react";

import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
} from "@gorhom/bottom-sheet";

import ThemedView from "../../themedComponents/ThemedView";
import ThemedText from "../../themedComponents/ThemedText";

import { Fontisto } from "@expo/vector-icons";

import styles from "./styles";
<<<<<<< HEAD:src/components/settingsModal/SettingsModal.tsx
import { ThemeContext, useTheme } from "../../contexts/ThemeContext";
import { supabase } from "../../lib/supabase";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigation, useRoute } from "@react-navigation/native";
=======
import { ThemeContext, useTheme } from "../../../contexts/ThemeContext";
import { supabase } from "../../../lib/supabase";
import { useAuth } from "../../../contexts/AuthContext";
>>>>>>> bdc17ab6e84f8427385be70ef3c2287f2511ab95:src/components/modals/settingsModal/SettingsModal.tsx

export default function SettingsModal({ ref, snapPoints }) {
  const { toggleTheme, theme } = useTheme();
  const { setAuth } = useAuth();
    const navigation = useNavigation();
    const route = useRoute();

  const handlePress = () => {
    
    if (route.name === "Home") {
      navigation.navigate("Quiz");
    } 
    
    else {
      navigation.navigate("Home", { screen: "Quiz" });
    }}

  const renderBackdrop = useCallback(
    (props: any) => (
      <BottomSheetBackdrop
        {...props}
        disappearsOnIndex={-1}
        appearsOnIndex={0}
      />
    ),
    []
  );

  async function onLogout() {
        ref.current?.dismiss();

    const { error } = await supabase.auth.signOut();

    if (error) {
      Alert.alert("Sair", "Erro ao sair da conta")
    }

  }

  return (
    <>
      <BottomSheetModal
        ref={ref}
        backdropComponent={renderBackdrop}
        snapPoints={snapPoints}
        index={1}
        enablePanDownToClose={true}
        handleIndicatorStyle={{ width: 100, backgroundColor: "#BFBFBF" }}
        backgroundStyle={{ backgroundColor: theme.background }}
      >
        <BottomSheetView>
          <View style={styles.container}>
            <ThemedText type="title" style={styles.title}>
              Configurações
            </ThemedText>

            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
              <Pressable
                style={{ flexDirection: "row" }}
                onPress={() => toggleTheme()}
              >
                <View style={styles.buttonContainer}>
                  <Fontisto name="day-sunny" size={20} color="#fff" />
                </View>
                <ThemedText type="subtitle">Modo claro</ThemedText>
              </Pressable>

              <Pressable onPress={handlePress}>
                <ThemedText type="subtitle" >Alterar seus dados</ThemedText>
              </Pressable>
            </View>

            <Pressable style={{width: "100%", justifyContent: "center", alignItems: "center", marginTop: 20}}
             onPress={onLogout}>
              <ThemedText type="title">Sair</ThemedText>
            </Pressable>
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    </>
  );
}
