import { View, Text, Pressable, Alert } from "react-native";
import React, { useCallback, useContext } from "react";

import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
} from "@gorhom/bottom-sheet";

import ThemedView from "../../themedComponents/ThemedView";
import ThemedText from "../../themedComponents/ThemedText";

import Ionicons from '@expo/vector-icons/Ionicons';

import styles from "./styles";
import { ThemeContext, useTheme } from "../../../contexts/ThemeContext";
import { supabase } from "../../../lib/supabase";
import { useAuth } from "../../../contexts/AuthContext";

import { useNavigation, useRoute } from "@react-navigation/native";

export default function SettingsModal({ ref, snapPoints }) {
  const { toggleTheme, theme } = useTheme();

  const { currentTheme } = useContext(ThemeContext);

  const isDark = currentTheme === "dark";


  const { setAuth } = useAuth();
  const navigation = useNavigation();
  const route = useRoute();



  const handlePress = () => {
      navigation.navigate("Quiz");
      ref.current.dismiss()
  };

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
      Alert.alert("Sair", "Erro ao sair da conta");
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
        handleIndicatorStyle={{ width: 100, backgroundColor: "#BFBFBF", opacity: 0.5, }}
        backgroundStyle={{ backgroundColor: theme.background }}
      >
        <BottomSheetView>
          <View style={styles.container}>
            <ThemedText type="title" style={styles.title} color={theme.title}>
              Configurações
            </ThemedText>

            <View
              style={{ flexDirection: "row", justifyContent: "space-between" }}
            >
            <Pressable
              style={{ flexDirection: "row", alignItems: "center" }}
              onPress={toggleTheme}
            >
              <View style={styles.buttonContainer}>
                {isDark ? (
                  <Ionicons name="sunny" size={20} color="#fff" />
                ) : (
                  <Ionicons name="moon" size={20} color="#fff" />
                )}
              </View>

              <ThemedText type="subtitle" style={{ marginLeft: 8, opacity: 0.7, }}>
                {isDark ? "Modo claro" : "Modo escuro"}
              </ThemedText>
            </Pressable>


              <Pressable onPress={handlePress}>
                <ThemedText type="subtitle" style={{ opacity: 0.7, }}>Alterar seus dados</ThemedText>
              </Pressable>
            </View>

            <Pressable
              style={{
                width: "100%",
                justifyContent: "center",
                alignItems: "center",
                marginTop: 30,
              }}
              onPress={onLogout}
            >
              <ThemedText type="title" color={theme.title}>Sair</ThemedText>
            </Pressable>
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    </>
  );
}
