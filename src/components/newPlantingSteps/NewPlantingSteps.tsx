import { View, Text, Pressable, TouchableOpacity } from "react-native";
import React, { useState } from "react";

import SoilStep from "./steps/SoilStep";
import SunlightStep from "./steps/SunlightStep";
import LocationStep from "./steps/LocationStep";
import PlantingTypeStep from "./steps/PlantingTypeStep";
import FinalStep from "./steps/FinalStep";
import { finishTrail } from "../../../services/trailService";
import { useAuth } from "../../contexts/AuthContext";
import SustainableStep from "./steps/SustainableStep";

export default function NewPlantingSteps({
  step,
  onBack,
  onNext,
  data,
  onSubmit,
  trailId,
  theme,
}) {
  const { user } = useAuth();
  const [choices, setChoices] = useState({
    location: null,
    plantingType: null,
    sustainable: false,
  });

  function handleChoice(field, value) {
    setChoices((prev) => ({ ...prev, [field]: value }));
    console.log(user?.name);
    onNext();
  }

  async function onFinish() {
    await finishTrail(trailId, choices);
    onSubmit();
  }

  const steps = {
    1: <SoilStep data={data} onNext={onNext} theme={theme} />,
    2: (
      <SunlightStep data={data} onNext={onNext} onBack={onBack} theme={theme} />
    ),
    3: (
      <LocationStep
        onSelect={(value) => handleChoice("location", value)}
        onBack={onBack}
        theme={theme}
      />
    ),
    4: (
      <PlantingTypeStep
        onSelect={(value) => handleChoice("plantingType", value)}
        onBack={onBack}
        theme={theme}
      />
    ),
    5: (
      <SustainableStep
        onSelect={(value) => handleChoice("sustainable", value)}
        onBack={onBack}
        theme={theme}
      />
    ),
    6: (
      <FinalStep
        choices={choices}
        onNext={onFinish}
        onBack={onBack}
        theme={theme}
      />
    ),
  };

  return <View style={{ flex: 1 }}>{steps[step]}</View>;
}
