import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import ThemedText from "../themedComponents/ThemedText";
import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";

type Option = {
  label: string;
  description?: string;
  value: string;
  color: string;
};

type Props = {
  options: Option[];
  selected: string | null;
  onSelect: (value: string) => void;
};

export const QuizItem: React.FC<Props> = ({ options, selected, onSelect }) => {

  const { theme } = useTheme();

  return (
    <View style={styles.optionsContainer}>
      {options.map((opt) => {
        const isSelected = selected === opt.value;
        return (
          <TouchableOpacity
            key={opt.value}
            style={[
              styles.option,
              { backgroundColor: theme.foreground },
              isSelected && { backgroundColor: opt.color },
            ]}
            onPress={() => onSelect(opt.value)}
          >
            <ThemedText color={theme.title}
              style={[styles.optionTitle, isSelected && styles.selectedText, !opt.description && {fontSize: 12,}]}
            >
              {opt.label}
            </ThemedText>
            {opt.description && (
              <ThemedText
              color={theme.title}
                style={[
                  styles.optionDescription,
                  isSelected && styles.selectedText,
                ]}
              >
                {opt.description}
              </ThemedText>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};