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


export default function NewPlantingSteps({ step, onBack, onNext, data, onSubmit, trailId }) {
  const {user} = useAuth();
  const [choices, setChoices] = useState({
    location: null, 
    plantingType: null, 
    sustainable: false,
  });

  function handleChoice(field, value)  {
    setChoices((prev) => ({ ...prev, [field]: value }));
    console.log(user?.name)
    onNext(); 
  };

  function onFinish() {
    onSubmit();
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
    5: (
      <SustainableStep
        onSelect={(value) => handleChoice("sustainable", value)}
        onBack={onBack}
      />
    ),
    6: <FinalStep choices={choices} onNext={onFinish} onBack={onBack} />,
  };

  return <View style={{flex: 1}}>{steps[step]}</View>;
}
