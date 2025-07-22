import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

import getStyles from './styles';

import { Feather } from '@expo/vector-icons'

export default function HeaderTitle({ title, subtitle }){
    const { colors } = useTheme();
    const styles = getStyles(colors);
    return(
        <View style={styles.container}>

            <View style={styles.titleContainer}>
                <Text style={[styles.title, {fontFamily: 'Lexend-ExtraBold'}]}>{title}</Text>
                <Text style={styles.subTitle}>{subtitle}</Text>
            </View>

        </View>
    )
}