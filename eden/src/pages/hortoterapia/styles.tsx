import { StyleSheet } from "react-native";


const getHortoterapiaStyles = (Colors) => StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: Colors.background,
    },
    titleContainer: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        marginTop: 25, 
    },
    title: {
        fontFamily: 'Lexend-Bold',
        fontSize: 18,
        color: Colors.title,

    },
    text: {
        fontFamily: 'Lexend-Bold',
        color: '#fff',
    },
    reminderContainer: {
        flexDirection: 'row',
        padding: 20,
        paddingTop: 10,
        alignItems: 'center',
        justifyContent: 'space-between'
    },
    reminderInfo: {
        marginLeft: 5,
    },
    reminderCheckbox: {
        backgroundColor: '#fff',
        width: 20,
        height: 20,
        borderRadius: 2,
        justifyContent: 'center',
        alignItems: 'center',
    },
    
});

export default getHortoterapiaStyles;