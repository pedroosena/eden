import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";

import {Feather } from "@expo/vector-icons";

import ThemedText from "../themedComponents/ThemedText";

import styles from "./styles";

import { useTheme } from "../../contexts/ThemeContext";
import { getPlant } from "../../../services/plantService";
import CardBackground from "../../../assets/svg/CardBackground";
import { formatDateTime } from "../../utils/date";


export default function PlantItem({index, item, data, onChange }) {
    const { theme } = useTheme();
    const [plant, setPlant] = useState([]);

    const { time: wateringTime } = formatDateTime(
        item.next_watering
      );


  useEffect(() => {
    async function fetchTrailDetals() {
      const result = await getPlant(data.plant_id);
      setPlant(result);
      console.log(typeof(startedDate))
    }

    fetchTrailDetals();
  }, []);

      
    
  return (
    <View style={{flexDirection: 'row', justifyContent: 'space-between', width: '95%', alignSelf:'center'}  }>
        <ThemedText style={{width: '30%', textAlign: 'center'}}>{wateringTime}</ThemedText>
        <View style={index === 0 ? styles.firstItemContainer : styles.container}>
          {index != 0 && (
            <CardBackground
              width="100%"
              height={87}
              style={{ position: "absolute", left: 0, top: -14 }}/>
          )}

          <View style={[styles.content, ]}>
            <View style={{ flexDirection: "row" }}>
              

              <View style={styles.descriptionContainer}>
                <ThemedText type="text" style={styles.title}>
                  {plant?.common_name}
                </ThemedText>
                <ThemedText style={styles.priority}>{plant?.scientific_name}</ThemedText>
              </View>
            </View>
                                    
            <View style={styles.checkboxContainer}>
              {item.concluido && <Feather name="check" size={15} color="#000" />}
            </View>
          </View>
          </View>
    </View>

    
  );
}
