import { View, Text, Image, TouchableOpacity } from 'react-native';
import { useTheme } from '../../hooks/useTheme';

import getStyles from './styles';

import { Feather } from '@expo/vector-icons'

export default function HeaderIcons(){
    const { colors } = useTheme();
    const styles = getStyles(colors);
    return(
        <View style={styles.container}>
            <View style={styles.icons}>
                <TouchableOpacity>
                    <Image source={require('../../../assets/icons/settings-icon.png')}/>
                </TouchableOpacity>
                <Image style={styles.logo} source={require('../../../assets/green-logo.png')} />
            </View>

        </View>
    )
}