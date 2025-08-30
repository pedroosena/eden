import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import ThemedText from "../themedComponents/ThemedText";
import styles from "./styles";


type Dictionary = {
  title: string[];
  subtitle?: string[];
  color: string[];
  apiValue: string[];
};

type Props = {
  optionsDict: Dictionary; // <-- recebe o dicionário
  selected: string | null;
  onSelect: (value: string) => void;
};

export const QuizItem: React.FC<Props> = ({
  optionsDict,
  selected,
  onSelect,
}) => {

  const options = optionsDict.title.map((title, index) => ({
    label: title,
    description: optionsDict.subtitle ? optionsDict.subtitle[index] : undefined,
    value: optionsDict.apiValue[index],
    color: optionsDict.color[index],
  }));

  return (
      <View style={styles.optionsContainer}>
        {options.map((opt) => {
          const isSelected = selected === opt.value;
          return (
            <TouchableOpacity
              key={opt.value}
              style={[
                styles.option,
                { backgroundColor: '#EEEEEE'},
                isSelected && { backgroundColor: opt.color},
              ]}
              onPress={() => onSelect(opt.value)}
            >
              <ThemedText style={[styles.optionTitle, isSelected && styles.selectedText]}>
                {opt.label}
              </ThemedText>
              {opt.description ? (
                <ThemedText style={[styles.optionDescription, isSelected && styles.selectedText]}>
                  {opt.description}
                </ThemedText>
              ) : null}
            </TouchableOpacity>
          );
        })}
      </View>
  );
};

