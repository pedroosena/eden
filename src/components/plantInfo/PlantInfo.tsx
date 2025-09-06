import { View, Text } from 'react-native'
import React from 'react'
import ThemedView from '../themedComponents/ThemedView'
import styles from './styles'
import ThemedText from '../themedComponents/ThemedText'

export default function PlantInfo({title, info}) {
  if (!info || info == undefined || info == "null") {
    return null;
  }

  if (info == "true") {
    info = "sim"
  }
  else if (info == "false") {
    info = "não"
  }

  return (
    <ThemedView type="foreground" style={styles.container}>
      <ThemedText style={{width: "45%"}}>{title}</ThemedText>
      <ThemedText style={styles.info}>{info}</ThemedText>
    </ThemedView>
  )
}