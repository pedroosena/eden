import React,{ useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { FlatList, ScrollView, Image, Text, View, TouchableOpacity, Button, Pressable } from 'react-native';
import BottomSheet, {BottomSheetView} from '@gorhom/bottom-sheet';
import { FontAwesome5, Entypo, Ionicons } from '@expo/vector-icons'

import { useTheme } from '../../hooks/useTheme';


import HeaderIcons from '../../components/HeaderIcons/HeaderIcons';
import HeaderTitle from '../../components/HeaderTitle/HeaderTitle';
import SearchBar from '../../components/SearchBar/SearchBar';
import TrailItem from '../../components/TrailItem/TrailItem';

import { getTrilhas, getLembretes } from '../../utils/dbTemp';

import getStyles from './styles';
import CardBackground from '../../../assets/svg/CardBackground';


export default function Home() {
  const { colors } = useTheme();
  const styles = getStyles(colors);

  const trilhas = getTrilhas();
  const [lembretes, setLembretes] = useState([]);

  const [expandTrials, setExpandTrials] = useState(false);

  useEffect(() => {
    setLembretes(getLembretes());
  }, []);


  const handleReminderChange = (index) =>
  {
    const lembretesList = [...lembretes];
    lembretesList[index].concluido = !lembretesList[index].concluido;
    setLembretes(lembretesList);
  }

  const priorityColors = {
    alta: colors.brownCard,
    media: colors.yellowCard,
    baixa: colors.greenCard,
  }

  return (
    <View style={styles.container}>
     
      <HeaderIcons/>

      

      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{padding: 20, paddingTop: 0, paddingBottom: 150}}>
       
        <HeaderTitle title='Olá, Usuário!' subtitle='Lorem Ipsum is simply dummy text'/>
        <SearchBar/>

        <View style ={styles.titleContainer}>
          <Text style={styles.title}>Trilhas iniciadas</Text>
          <TouchableOpacity onPress={() => setExpandTrials(!expandTrials)}>
            <FontAwesome5 name='expand' size={20} color="#666666" />
          </TouchableOpacity>
        </View>

        {expandTrials === false 
        ?
          <FlatList 
            data={trilhas}
            horizontal={true}
            showsHorizontalScrollIndicator={true}
            renderItem={({ item, index }) => (
              <TrailItem data={item} horizontal={true}/>
            )}
            keyExtractor={(item, index) => String(index)}
          />
          
        :

          trilhas.map((item, index) => (
            <TrailItem data={item} horizontal={false}/>
          ))
        }
        

        <View style ={styles.titleContainer}>
          <Text style={styles.title}>Lembretes</Text>         
          <Entypo name='dots-three-vertical' size={20} color="#666666" />
        </View>

        {lembretes.map((item, index) => (
          <View style={{marginBottom: 15}}>   
              
              {index !== 0 &&
                <CardBackground width='100%' fillColor={priorityColors[item.prioridade]} 
                               style={{ position: 'absolute', top: -18, left: 0 }}/>
              }

              <View style={[styles.reminderContainer, index === 0 && {
                backgroundColor: priorityColors[item.prioridade],
                marginTop: 10,
                borderBottomRightRadius: 25,
                borderTopLeftRadius: 30,
              }]}>
                <View style={{flexDirection: 'row', alignItems: 'center'}}>
                  <Ionicons name={item.icon} size={25} color='#fff' />
                  <View style={styles.reminderInfo}>
                    <Text style={[styles.text,{fontSize: 15}]}>{item.titulo}</Text>
                    <Text style={[styles.text,{fontSize: 11}]}>{item.prioridade}</Text>
                  </View>
                </View>

                
                <Pressable style={styles.reminderCheckbox} onPress={() => handleReminderChange(index)}>
                  {item.concluido && 
                    <FontAwesome5 name='check' size={12} color={colors.primary}/>
                  } 
                </Pressable>
              </View>
              

          </View>
        )
        )}
      
      </ScrollView>

    </View>
  );
}
