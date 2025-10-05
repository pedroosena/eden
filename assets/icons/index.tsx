import { View, Text } from "react-native";
import React from "react";
import ArrowRight from "./ArrowRight";
import Filter from "./Filter";
import Search from "./Search";
import Settings from "./Settings";
import Logo from "./logo";

export default function Icon({ name, ...props }) {
  const icons = {
    arrowRight: ArrowRight,
    filter: Filter,
    search: Search,
    settings: Settings,
    logo: Logo
  };

  const IconComponent = icons[name];

  return (
    <IconComponent 
        height={props.size || 24}
        width={props.size || 24}
        color={props.color || "#FFF"}
        {...props}
      />
  );
}


