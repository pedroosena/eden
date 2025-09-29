// src/components/PointedCard/PointedCard.tsx

import React from 'react';
import { View, StyleSheet } from 'react-native';
import { getDarkerColor } from '../../utils/darkenColor';
import CardBackground from '../../../assets/svg/CardBackground'; 

// O componente recebe o conteúdo (children) e a cor de fundo (baseColor)
export default function PointedCard({ children, baseColor, index }) {
  // 1. Calcula a cor escura para o print
  const darkerColor = getDarkerColor(baseColor, -0.15); 
  
  // Condição para o primeiro item, se precisar de estilo diferente (ex: bordas)
  const isFirst = index === 0;

  return (
    // O container principal define o formato, altura e cor de fundo
    <View 
      style={[
        styles.container, 
        isFirst ? styles.firstItem : styles.otherItems, 
        { backgroundColor: baseColor }
      ]}
    >
      {/* 2. Renderiza o print da planta (SVG) */}
      {/* O print só aparece nos itens que não são o primeiro */}
      {!isFirst && (
        <CardBackground
          width="100%"
          height={99}
          style={styles.backgroundSvg}
          fillColor={darkerColor} // Usa a cor escura
        />
      )}
      
      {/* 3. Renderiza o conteúdo que foi passado */}
      <View style={styles.contentWrapper}>
          {children}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 88,
    width: '70%',
    marginBottom: 10,
    justifyContent: 'center',
    position: 'relative', // Importante para o SVG Absolute
  },
  // Estilos de borda que definem o formato de 'ponta'
  firstItem: {
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  otherItems: {
    // Se o seu SVG cobre o formato, você pode não precisar de bordas complexas aqui.
  },
  backgroundSvg: {
    position: 'absolute', 
    left: 0, 
    top: -14, // Posição para que a ponta fique visível
  },
  contentWrapper: {
    paddingLeft: 10, // Ajuste o padding para o conteúdo não ser coberto pelo SVG
    zIndex: 1, // Garante que o conteúdo fique acima do SVG
  }
});