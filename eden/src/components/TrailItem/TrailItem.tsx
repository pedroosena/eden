import { View, Text } from 'react-native';
import * as Progress from 'react-native-progress';

import { useTheme } from '../../hooks/useTheme';
import getStyles from './styles';



export default function TrailItem({ data, horizontal }){
    const { colors } = useTheme();
    const styles = getStyles(colors);
    return(
        <View style={[styles.container, { marginRight: horizontal === true ? 20 : 0}]}>
            <Text style={[styles.title, {fontSize: horizontal === true ? 13 : 15}]}>{data.nome}</Text>
            <Text style={styles.description}>{data.descricao}</Text>

            <View style={[styles.progressContainer, {justifyContent: horizontal === true ? 'center' : 'flex-start'}]}>
                <Progress.Bar progress={data.progresso/100} width={horizontal === true ? 138: 250} color={colors.primary} unfilledColor='#50704D'
                        height={8} borderRadius={4} borderColor='#50704D'/>
                <Text style={[styles.progress, {fontSize: horizontal === true ? 10 : 13}]}>{data.progresso}% </Text>
            </View>
            
        </View>
    )
}