import { View, Text, Image, TouchableOpacity, TextInput } from 'react-native';

import { Feather } from '@expo/vector-icons'

import { useTheme } from '../../hooks/useTheme';
import getStyles from './styles';



export default function SearchBar(){
    const { colors } = useTheme();
    const styles = getStyles(colors);
    return(
        <View style={styles.container}>
            
            <Feather name='search' size={25} color='#9C9C9C' />
            <TextInput 
                style={styles.input}
            />
        </View>
    )
}