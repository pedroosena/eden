import { View, Text, Pressable, TouchableOpacity } from "react-native";
import React, { useState } from "react";

import SoilStep from "./steps/SoilStep";
import SunlightStep from "./steps/SunlightStep";
import LocationStep from "./steps/LocationStep";
import PlantingTypeStep from "./steps/PlantingTypeStep";
import FinalStep from "./steps/FinalStep";
import { finishTrail } from "../../../services/trailService";


export default function NewPlantingSteps({ step, onBack, onNext, data, onSubmit, trailId }) {
  const [choices, setChoices] = useState({
    location: null, 
    plantingType: null, 
  });

  function handleChoice(field, value)  {
    setChoices((prev) => ({ ...prev, [field]: value }));
    onNext(); 
  };

  function onFinish() {
    onSubmit();
    console.log("AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA")
    finishTrail(trailId, choices);
  }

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
    5: <FinalStep choices={choices} onNext={onFinish} onBack={onBack} />,
  };

  return <View style={{flex: 1}}>{steps[step]}</View>;
}
