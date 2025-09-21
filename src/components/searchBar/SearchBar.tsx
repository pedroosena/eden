import { View, Text, TextInput, TouchableOpacity } from 'react-native'
import React from 'react'

import { EvilIcons } from '@expo/vector-icons'
import ThemedView from '../themedComponents/ThemedView'
import styles from './styles'

export default function SearchBar(props) {
  return (
    <ThemedView type='foreground' style={styles.container}>
      <TextInput 
        style={styles.input}
        value={props.value}
        onChangeText={props.onChangeText}
        onSubmitEditing={props.onSubmit}
      />
      <TouchableOpacity onPress={() => props.onPress()} style={{height: "100%", justifyContent: "center"}}>
        <EvilIcons name='search' size={38} color='#9C9C9C'/>
      </TouchableOpacity>
    </ThemedView>
  )
}