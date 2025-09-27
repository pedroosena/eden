import {
  View,
  Text,
  Pressable,
  Alert,
  Touchable,
  TouchableOpacity,
} from "react-native";
import React, { useCallback, useEffect, useState } from "react";

import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetBackdrop,
  BottomSheetScrollView,
} from "@gorhom/bottom-sheet";

import ThemedText from "../../themedComponents/ThemedText";
import styles from "./styles";
import { useTheme } from "../../../contexts/ThemeContext";
import {
  getTrail,
  updateTrail,
  updateTrailStep,
} from "../../../../services/trailService";
import { getPlant } from "../../../../services/plantService";
import { daysDifference, formatDateTime } from "../../../utils/date";
import NewPlantingSteps from "../../newPlantingSteps/NewPlantingSteps";
import { Image } from "expo-image";
import { ScrollView } from "react-native-gesture-handler";
import colors from "../../../../constants/colors";

export default function ArticleModal({ ref, snapPoints, data, onDismiss }) {


  const { theme } = useTheme();
  const [loading, setLoading] = useState(false);

  const getColor = () => {
    switch (data?.type) {
      case "artigo":
        return theme.primary;
      case "receita":
        return colors.yellow;
      case "tutorial":
        return colors.brown;
      default:
        return theme.text; // fallback
    }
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

  return (
    <BottomSheetModal
      ref={ref}
      backdropComponent={renderBackdrop}
      snapPoints={snapPoints}
      index={1}
      enablePanDownToClose={true}
      handleIndicatorStyle={{ width: 100, backgroundColor: "#BFBFBF" }}
      backgroundStyle={{ backgroundColor: theme.background }}
      onDismiss={onDismiss}
    >
      <BottomSheetScrollView contentContainerStyle={styles.container}>
        {/* Título e subtítulo */}
        <ThemedText type="title" style={{ color: getColor() }}>{data?.title}</ThemedText>
        <ThemedText type="subtitle" style={{ color: getColor() }}>{data?.subtitle}</ThemedText>
        <View style={styles.line}></View>

        {/* Se existir imagem */}

        {data?.type === "artigo" ? (
          <>
          <ThemedText type="text" style={{marginBottom:20}}>{data?.content}</ThemedText>
          {data?.image && (
          <Image
            source={{ uri: data.image }}
            style={{ width: "100%", height: 200, borderRadius: 12, marginBottom: 16 }}
            contentFit="cover"
          />
        )}
        </>
          
        ) : (
          <>
            {data?.image && (
            <Image
              source={{ uri: data.image }}
              style={{ width: "100%", height: 200, borderRadius: 12, marginBottom: 16 }}
              contentFit="cover"
            />
          )}
            <ThemedText type="subtitle" style={{ color: getColor() }}>
              Materiais
            </ThemedText>
            <ThemedText type="text">{data?.materials}</ThemedText>

            <View style={styles.line}></View>

            <ThemedText type="subtitle" style={{ color: getColor() }}>
              Modo de fazer
            </ThemedText>
            <ThemedText type="text">{data?.steps}</ThemedText>
          </>
        )}

        <View style={styles.line}></View>
      </BottomSheetScrollView>
    </BottomSheetModal>
  );
}
