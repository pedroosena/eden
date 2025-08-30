import { StyleSheet } from "react-native";
import colors from "../../../constants/colors";

const styles = StyleSheet.create({
    container: {
        padding: 30,
        paddingTop: 20,
        
    },
    title: {
        fontSize: 25,

    },
    searchContainer: {
        flexDirection: "row",
        justifyContent: "space-between",
        marginTop: 20,
        marginBottom: 20,
    },
    searchBarContainer: {
        flexDirection: "row",
        width: "83%",
        height: 50,
        paddingHorizontal: 10,
        alignItems: 'center',
        borderRadius: 6,
    },
    input: {
        flex: 1,
        fontFamily: 'Lexend-Bold',
        fontSize: 16,
        color: '#9c9c9c'
    },
    filterContainer: {
        backgroundColor: colors.green,
        padding: 10,
        borderRadius: 6,
        width: "15%",
        alignItems: "center",
        justifyContent: "center",
    },
})

export default styles;