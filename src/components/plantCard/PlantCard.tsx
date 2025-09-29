// src/components/PlantCard/PlantCard.tsx

import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import PlantPattern from '../PlantPattern/PlantPattern'; 

// Define os tipos de plantas válidos (para tipagem)
type PlantType = 'lavanda' | 'cacto' | 'tomate'; 

interface PlantCardProps {
  // Recebe o tipo de planta para selecionar o ícone
  plantType: PlantType; 
  
  // Recebe a cor de fundo JÁ CALCULADA pela sua lógica de subtipos
  backgroundColor: string; 
  
  // Recebe a cor escura para contraste (texto e pattern)
  darkColor: string; 

  plantName: string; 
  lastWatered: string; // Exemplo de dado que será exibido
}

export default function PlantCard({ 
  plantType, 
  backgroundColor, 
  darkColor, 
  plantName, 
  lastWatered 
}: PlantCardProps) {

  return (
    <Pressable 
      style={[styles.cardContainer, { backgroundColor: backgroundColor }]}
      onPress={() => { /* Lógica de navegação ou ação aqui */ }}
    >
      
      {/* 1. O Padrão de Fundo (Usa a versão atual do PlantPattern) */}
      <PlantPattern 
        plantType={plantType} 
        fillColor={darkColor} 
      />
      
      {/* 2. O Conteúdo do Card (Fica acima do padrão) */}
      <View style={styles.content}>
        <Text style={[styles.plantName, { color: darkColor }]}>
          {plantName}
        </Text>
        <Text style={[styles.details, { color: darkColor }]}>
          Última rega: {lastWatered}
        </Text>
      </View>

    </Pressable>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    width: 300, 
    height: 150,
    borderRadius: 15,
    margin: 10,
    overflow: 'hidden', // Importante para que o padrão seja cortado
    shadowColor: '#000', 
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  content: {
    padding: 20,
    // Garante que o texto fique por cima do PlantPattern
    position: 'relative', 
    zIndex: 1, 
  },
  plantName: {
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  details: {
    fontSize: 14,
    opacity: 0.7,
  },
});