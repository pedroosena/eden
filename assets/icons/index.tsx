import { View, Text } from "react-native";
import React from "react";
import ArrowRight from "./ArrowLeft";

export default function Icon({ name, ...props }) {
  const icons = {
    arrowRight: ArrowRight,
  };

  const IconComponent = icons[name];

  return (
    <IconComponent 
        height={props.size || 24}
        width={props.size || 24}
        strokeWidth={props.strokeWidth || 24}
        color={props.color || "#FFF"}
        {...props}
      />
  );
}


