// src/components/PlantPattern/PlantPattern.tsx

import React from 'react';
import { View, StyleSheet } from 'react-native';

// Importa todos os SVGs unitários
import LavenderIcon from '../../../assets/svg/LavenderIcon'; 
import CactusIcon from '../../../assets/svg/CactusIcon'
import TomatoIcon from '../../../assets/svg/TomatoIcon'

// Mapeia o nome da planta para o componente SVG
const PLANT_ICONS = {
  lavanda: LavenderIcon,
  cacto: CactusIcon,
  tomate: TomatoIcon,
  // Adicione outras plantas aqui
};

interface PlantPatternProps {
  plantType: keyof typeof PLANT_ICONS; // Exige um tipo válido (lavanda, cacto, tomate)
  fillColor: string; // A cor escura
}

export default function PlantPattern({ plantType, fillColor }: PlantPatternProps) {
  const IconComponent = PLANT_ICONS[plantType];

  if (!IconComponent) return null; // Retorna nulo se o tipo for inválido

  // O componente renderiza o ícone em vários lugares com estilo absoluto
  return (
    <View style={styles.container}>
      {/* Exemplo de Ícone no Canto Superior Esquerdo */}
      <View style={[styles.iconWrapper, styles.topLeft]}>
        <IconComponent width={30} height={30} fillColor={fillColor} style={{ opacity: 0.3 }} />
      </View>

      {/* Exemplo de Ícone no Canto Inferior Direito */}
      <View style={[styles.iconWrapper, styles.bottomRight]}>
        <IconComponent width={40} height={40} fillColor={fillColor} style={{ opacity: 0.2 }} />
      </View>
      
      {/* Adicione mais posições conforme o seu design de "distribuído" */}
    </View>
  );
}

const styles = StyleSheet.create({
 container: {
    // Este container deve cobrir toda a área do card onde o padrão aparecerá
    ...StyleSheet.absoluteFillObject,
    // CORREÇÃO: Adiciona zIndex para garantir que fique no fundo (abaixo do zIndex: 1 do conteúdo)
    zIndex: 0, 
  },
  iconWrapper: {
    position: 'absolute',
  },
  topLeft: {
    top: 5,
    left: 10,
    transform: [{ rotate: '-15deg' }], // Para um efeito mais orgânico
  },
  bottomRight: {
    bottom: -10, // Sai um pouco da borda
    right: 5,
  },
  // Adicione mais estilos (topRight, bottomLeft, etc.)
});