// src/components/PlantPatternBackground/PlantPatternBackground.tsx

import React from 'react';
import { View, StyleSheet, StyleProp, ViewStyle } from 'react-native';

// Importe o utilitário de cor e o SVG do padrão de planta
import { getDarkerColor } from '../../utils/darkenColor'; 
import PlantPatternSVG from '../../../assets/svg/PlantPatternSVG'; // Assumindo que este é o seu SVG

interface PatternProps {
  baseColor: string; // A cor de fundo do card pai (verde, amarelo, marrom)
  style?: StyleProp<ViewStyle>; // Permite que o componente pai passe estilos de tamanho/posição
}

export default function PlantPatternBackground({ baseColor, style }: PatternProps) {
  // Calcula a cor escura para o print
  const darkerColor = getDarkerColor(baseColor, -0.15); 

  return (
    // Usa um container que receberá o estilo de tamanho do componente pai
    <View style={[styles.container, style]}>
      <PlantPatternSVG
        width="100%"
        height="100%"
        style={styles.svg}
        fillColor={darkerColor} // Usa a cor escura
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // Importante para posicionar o SVG em relação ao item pai
    position: 'absolute', 
    top: 0,
    left: 0,
    // O tamanho deve ser herdado do componente pai via 'style' prop
  },
  svg: {
    position: 'absolute', 
    // Garante que o SVG cubra a área definida pelo 'container'
  },
});