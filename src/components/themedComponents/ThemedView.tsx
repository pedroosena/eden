import React, { useContext } from "react";
import {
  View,
  ViewProps,
  ViewStyle,
  StyleProp,
  SafeAreaView,
} from "react-native";

import { useTheme } from "../../contexts/ThemeContext";
import { useSafeAreaInsets } from "react-native-safe-area-context";

type ThemedViewType = "background" | "foreground";

interface ThemedViewProps extends ViewProps {
  style?: StyleProp<ViewStyle>;
  type?: ThemedViewType;
}

export default function ThemedView({
  style,
  type = "background",
  ...props
}: ThemedViewProps) {
  const { theme } = useTheme();

  const insets = useSafeAreaInsets();

  if (type === "background") {
    return (
      <SafeAreaView
        style={[
          {
            backgroundColor: theme.background,
            padding: 25,
            paddingTop: 45,
            paddingBottom: insets.bottom > 0 ? insets.bottom : 20,
            flex: 1,
          },
          style,
        ]}
        {...props}
      />
    );
  }

  return (
    <View style={[{ backgroundColor: theme.foreground }, style]} {...props} />
  );
}
