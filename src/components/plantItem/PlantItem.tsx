// import { View, Text } from "react-native";
// import React, { useEffect, useState } from "react";

// import { Feather } from "@expo/vector-icons";

// import ThemedText from "../themedComponents/ThemedText";

// import styles from "./styles";

// import { useTheme } from "../../contexts/ThemeContext";
// import { getPlant } from "../../../services/plantService";
// import CardBackground from "../../../assets/svg/CardBackground";
// import { formatDateTime } from "../../utils/date";
// import colors from "../../../constants/colors";

// export default function PlantItem({ index, item, data, onChange }) {
//   const { theme } = useTheme();
//   const [plant, setPlant] = useState<any>();

//   const { date: wateringTime } = formatDateTime(item.next_watering);

//   const getColor = () => {
//     if (data?.sustainable == true) {
//       return colors.brown;
//     } else if (data?.medicinal == true) {
//       return colors.yellow;
//     } else {
//       return colors.green;
//     }
//   };

//   useEffect(() => {
//     async function fetchTrailDetals() {
//       const result = await getPlant(data.plant_id);
//       setPlant(result);
//       console.log(typeof startedDate);
//     }

//     fetchTrailDetals();
//   }, []);

//   return (
//     <View style={styles.container}>
//       <View style={[styles.dateContainer, {borderColor: theme.foreground}]}>
//         <ThemedText>
//           {wateringTime ? wateringTime.substring(0, 5) : ""}
//         </ThemedText>
//       </View>

//       <View
//         style={index === 0 ? [styles.firstItemContainer, {backgroundColor: getColor()}] : styles.curvedContainer}
//       >
//         {index != 0 && (
//           <CardBackground
//             width="100%"
//             height={99}
//             style={{ position: "absolute", left: 0, top: -14 }}
//             fillColor={getColor()}
//           />
//         )}

//         <View style={{ paddingLeft: 10 }}>
//           <ThemedText type="text" style={{ color: "#fff" }}>
//             {plant?.pt_name}
//           </ThemedText>
//           <ThemedText type="text" style={{ fontSize: 10 }} color="#FFF">
//             {plant?.scientific_name}
//           </ThemedText>
//         </View>
//       </View>
//     </View>
//   );
// }
// /*
//   return (
//     <View
//       style={{
//         flexDirection: "row",
//         justifyContent: "space-between",
//         width: "95%",
//         alignSelf: "center",
//       }}
//     >
//       <ThemedText style={{ width: "30%", textAlign: "center" }}>
//         {wateringTime ? wateringTime.substring(0, 5) : ""}
//       </ThemedText>
//       <View style={index === 0 ? styles.firstItemContainer : styles.container}>
//         {index != 0 && (
//           <CardBackground
//             width="100%"
//             height={87}
//             style={{ position: "absolute", left: 0, top: -14 }}
//           />
//         )}

//         <View style={[styles.content]}>
//           <View style={{ flexDirection: "row" }}>
//             <View style={styles.descriptionContainer}>
//               <ThemedText type="text" style={styles.title}>
//                 {plant?.pt_name ? plant?.pt_name : plant?.common_name}
//               </ThemedText>
//               <ThemedText style={styles.priority}>
//                 {plant?.scientific_name}
//               </ThemedText>
//             </View>
//           </View>
//         </View>
//       </View>
//     </View>
//   );
// }
// */


import { View, Text } from "react-native";
import React, { useEffect, useState } from "react";

import { Feather } from "@expo/vector-icons";
import ThemedText from "../themedComponents/ThemedText";
import styles from "./styles";

import { useTheme } from "../../contexts/ThemeContext";
import { getPlant } from "../../../services/plantService";
import CardBackground from "../../../assets/svg/CardBackground";
import { formatDateTime } from "../../utils/date";
import colors from "../../../constants/colors";

// NOVO: Importe o PlantPattern
// import PlantPattern from '../PlantPattern/PlantPattern'; 
import PlantPattern from "../plantPattern/PlantPattern";


// NOVO: Defina o tipo e a lógica para decidir qual ícone usar
type PatternPlantType = 'lavanda' | 'cacto' | 'tomate';

const getPatternType = (data: any): PatternPlantType => {
    // Você NÃO PRECISA MUDAR A LÓGICA DE CORES, apenas mapear
    // seus subtipos (sustentável, medicinal) para um dos ícones disponíveis.
    if (data?.sustainable == true) {
        return 'tomate'; 
    } else if (data?.medicinal == true) {
        return 'lavanda'; 
    }
    return 'cacto';
};


export default function PlantItem({ index, item, data, onChange }) {
  const { theme } = useTheme();
  const [plant, setPlant] = useState<any>();

  const { date: wateringTime } = formatDateTime(item.next_watering);

  const getColor = () => {
    if (data?.sustainable == true) {
      return colors.brown;
    } else if (data?.medicinal == true) {
      return colors.yellow;
    } else {
      return colors.green;
    }
  };

  // NOVO: Armazena a cor e o tipo de ícone
  const itemColor = getColor();
  const patternType = getPatternType(data);

  useEffect(() => {
    async function fetchTrailDetals() {
      const result = await getPlant(data.plant_id);
      setPlant(result);
      console.log(typeof startedDate);
    }

    fetchTrailDetals();
  }, []);

  return (
    <View style={styles.container}>
      <View style={[styles.dateContainer, {borderColor: theme.foreground}]}>
        <ThemedText>
          {wateringTime ? wateringTime.substring(0, 5) : ""}
        </ThemedText>
      </View>

      <View
        style={index === 0 ? [styles.firstItemContainer, {backgroundColor: itemColor}] : [styles.curvedContainer, {backgroundColor: itemColor}]} // Use itemColor e aplique a cor ao curvedContainer
      >
        {/* NOVO: PlantPattern para o fundo */}
        <PlantPattern
            plantType={patternType}
            fillColor={itemColor} 
        />
        
        {index != 0 && (
          <CardBackground
            width="100%"
            height={99}
            style={{ position: "absolute", left: 0, top: -14 }}
            fillColor={itemColor} // Usa a cor calculada
          />
        )}

        {/* Garante que o conteúdo do card fique acima do Pattern.
            O PlantPattern já tem zIndex: 0, então este conteúdo ficará acima. */}
        <View style={{ paddingLeft: 10 }}> 
          <ThemedText type="text" style={{ color: "#fff" }}>
            {plant?.pt_name}
          </ThemedText>
          <ThemedText type="text" style={{ fontSize: 10 }} color="#FFF">
            {plant?.scientific_name}
          </ThemedText>
        </View>
      </View>
    </View>
  );
}