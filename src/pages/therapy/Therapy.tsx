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
import getTherapyStyles from './styles';
import SearchBar from '../../components/searchBar/SearchBar';
import HeaderTitle from '../../components/headerTitle/HeaderTitle';
import { ScrollView } from 'react-native';
import { FontAwesome5 } from '@expo/vector-icons'
import ThemedView from '../../components/themedComponents/ThemedView';

const Therapy = () => {

   const { colors } = useTheme();
   const styles = getTherapyStyles(colors);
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
     <ThemedView>
             <HeaderIcons onPress={handlePresentModalPress} />
       
             <ScrollView
               contentContainerStyle={{ paddingBottom: 150 }}
               showsVerticalScrollIndicator={false}
             >
               <HeaderTitle />
               <SearchBar />
       
        <View style={styles.container}>
            <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{padding: 20, paddingTop: 0, paddingBottom: 150}}>
                
                  <HeaderTitle/>
                  <SearchBar/>
                  <View style ={styles.titleContainer}>
                          <Text style={styles.title}>Trilhas de hortoterapia</Text>
                          <TouchableOpacity onPress={() => setExpandHortiTherapyTrials(!expandHortiTherapyTrials)}>
                            <FontAwesome5 name='expand' size={20} color="#666666" />
                          </TouchableOpacity>
                  </View>

           </ScrollView>
        </View>
           </ScrollView>
        </ThemedView>
  );
};

export default Therapy;