import { StyleSheet } from "react-native";


const getStyles = (Colors) => StyleSheet.create({
    container: {
        paddingHorizontal: 20,
        paddingTop: 35,

    },
    icons: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },
    logo: {
        width: 40,
        height: 40,
    },

});

export default getStyles;