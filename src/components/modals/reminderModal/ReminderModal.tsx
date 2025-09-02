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
import { ThemeContext, useTheme } from "../../../contexts/ThemeContext";
import { supabase } from "../../../lib/supabase";
import { useAuth } from "../../../contexts/AuthContext";

export default function SettingsModal({ ref, snapPoints, data }) {
  const { toggleTheme, theme } = useTheme();
  const { setAuth } = useAuth();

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
              Lemrbete
            </ThemedText>

         
          </View>
        </BottomSheetView>
      </BottomSheetModal>
    </>
  );
}
