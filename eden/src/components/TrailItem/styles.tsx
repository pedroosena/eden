import { StyleSheet } from "react-native";


const getStyles = (Colors) => StyleSheet.create({
    container: {
        backgroundColor: '#EDEDED',
        justifyContent: 'center',
        paddingHorizontal: 15,
        borderRadius: 3,
        height: 85,
        marginTop: 15,
    },
    title: {
        fontFamily: 'Lexend-Bold',
        fontSize: 13,
        color: Colors.primary,
        
    },
    description: {
        fontFamily: 'Lexend-Bold',
        fontSize: 10,
        color: '#50704D',

    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 6,
    },
    progress: {
        fontFamily: 'Lexend-Bold',
        fontSize: 10,
        marginLeft: 5,
    }
});

export default getStyles;