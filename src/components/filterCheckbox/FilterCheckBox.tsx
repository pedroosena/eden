import { View, Text } from "react-native";
import React from "react";

import BouncyCheckbox from "react-native-bouncy-checkbox";
import styles from "./styles";
import colors from "../../../constants/colors";
import { useTheme } from "../../contexts/ThemeContext";
 
export default function FilterCheckBox({ isChecked, setChecked, text }) {
    const {theme} = useTheme()
  return (
    <View>
      <BouncyCheckbox
        isChecked={isChecked}
        text={text}
        textContainerStyle={{marginLeft: 5, marginBottom: 5}}
        textStyle={[styles.text, {color: theme.subTitle}]}
        size={18}
        fillColor={colors.green}
        useBuiltInState={false}
        innerIconStyle={{borderRadius: 4}}
        iconStyle={{borderRadius: 4}}
        onPress={(checked: boolean) => {
          setChecked();
        }}
      />
    </View>
  );
}
