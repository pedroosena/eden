import { View, Text, Pressable, TouchableOpacity } from "react-native";
import React, { useState } from "react";
import ThemedText from "../themedComponents/ThemedText";
import styles from "./styles";
import { useTheme } from "@react-navigation/native";
import Icon from "../../../assets/icons";
import SoilStep from "./steps/SoilStep";
import SunlightStep from "./steps/SunlightStep";
import LocationStep from "./steps/LocationStep";
import PlantingTypeStep from "./steps/PlantingTypeStep";
import FinalStep from "./steps/FinalStep";


export default function NewPlantingSteps({ step, onBack, onNext, data, onSubmit }) {
  const [choices, setChoices] = useState({
    location: null, 
    plantingType: null, 
  });

  const handleChoice = (field, value) => {
    setChoices((prev) => ({ ...prev, [field]: value }));
    onNext(); 
  };

  const steps = {
    1: <SoilStep data={data} onNext={onNext} />,
    2: <SunlightStep data={data} onNext={onNext} onBack={onBack} />,
    3: (
      <LocationStep
        onSelect={(value) => handleChoice("location", value)}
        onBack={onBack}
      />
    ),
    4: (
      <PlantingTypeStep
        onSelect={(value) => handleChoice("plantingType", value)}
        onBack={onBack}
      />
    ),
    5: <FinalStep choices={choices} onNext={onSubmit} onBack={onBack} />,
  };

  return <View style={{flex: 1}}>{steps[step]}</View>;
}
