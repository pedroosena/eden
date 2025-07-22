import { StyleSheet } from "react-native";


const getStyles = (Colors) => StyleSheet.create({
    container: {
        flexDirection: 'row',
        backgroundColor: '#EDEDED',
        alignItems: 'center',
        paddingHorizontal: 10,
        borderRadius: 6,
        height: 50,
        padding: 0,
    },
    input: {
        flex: 1,

    }
});

export default getStyles;