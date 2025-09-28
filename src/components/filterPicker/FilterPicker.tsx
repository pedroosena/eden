import { View } from "react-native";
import React from "react";
import { Picker } from "@react-native-picker/picker";
import ThemedText from "../themedComponents/ThemedText";
import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";

export default function FilterPicker({ value, onValueChange, items, label, theme }) {
  return (
    <View style={styles.container}>
      <ThemedText type="text" >
        {label}
      </ThemedText>
      <View style={[styles.pickerContainer, {borderColor: theme.foreground}]}>
        <Picker
          selectedValue={value}
          mode="dropdown"
          onValueChange={(itemValue) => onValueChange(itemValue)}
        >
          {items.map((item, index) => (
            <Picker.Item
              key={index}
              label={item.label}
              value={item.value}
              style={{
                color: theme.subTitle,
                fontSize: 14,
                fontFamily: "Lexend-Bold",
                backgroundColor: theme.background
              }}
            />
          ))}
        </Picker>
      </View>
    </View>
  );
}
