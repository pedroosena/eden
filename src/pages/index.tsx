import { View, Text, TouchableOpacity, ActivityIndicator } from 'react-native'
import React, { useEffect } from 'react'
import { useNavigation } from '@react-navigation/native'
import { useAuth } from '../contexts/AuthContext';
import CompleteLogo from '../../assets/svg/CompleteLogo';
import colors from '../../constants/colors';

export default function Index() {

  const navigation = useNavigation();

  return (
    <View style={{flex: 1, alignItems: "center", justifyContent: "center"}}>
      <ActivityIndicator size={'large'} color={colors.primary}/>
    </View>
  )
}