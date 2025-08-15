import React, {useState, useCallback, useMemo, useRef } from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import {
  BottomSheetModal,
  BottomSheetView,
  BottomSheetModalProvider,
  TouchableOpacity,
  

} from '@gorhom/bottom-sheet';
import TrailItem from '../../components/trailItem/TrailItem';
import { useTheme } from '@react-navigation/native';
import HeaderIcons from '../../components/headerIcons/HeaderIcons';
import getHortoterapiaStyles from './styles';
import SearchBar from '../../components/searchBar/SearchBar';
import HeaderTitle from '../../components/headerTitle/HeaderTitle';
import { ScrollView } from 'react-native-gesture-handler';
import { FontAwesome5 } from '@expo/vector-icons'

const Hortoterapia = () => {

   const { colors } = useTheme();
   const styles = getHortoterapiaStyles(colors);
   const[expandHortiTherapyTrials, setExpandHortiTherapyTrials] = useState(false);

  // ref
  const bottomSheetModalRef = useRef<BottomSheetModal>(null);

  // callbacks
  const handlePresentModalPress = useCallback(() => {
    bottomSheetModalRef.current?.present();
  }, []);
  const handleDismissModalPress = useCallback(() => {
    bottomSheetModalRef.current?.dismiss();
  }, []);
  const handleSheetChanges = useCallback((index: number) => {
    console.log('handleSheetChanges', index);
  }, []);

  // renders
  return (
        <View style={styles.container}>
          <HeaderIcons/>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{padding: 20, paddingTop: 0, paddingBottom: 150}}>
                
                  <HeaderTitle title='Olá, Usuário!' subtitle='Lorem Ipsum is simply dummy text'/>
                  <SearchBar/>
                  <View style ={styles.titleContainer}>
                          <Text style={styles.title}>Trilhas de hortoterapia</Text>
                          <TouchableOpacity onPress={() => setExpandHortiTherapyTrials(!expandHortiTherapyTrials)}>
                            <FontAwesome5 name='expand' size={20} color="#666666" />
                          </TouchableOpacity>
                  </View>



           </ScrollView>
        </View>
  );
};

export default Hortoterapia;