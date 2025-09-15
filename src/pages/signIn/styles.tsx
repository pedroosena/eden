import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
    container: {
        alignItems: 'center',
        flex: 1,
        justifyContent: "center"
    },
    logoContainer: {
        marginTop: -40,
        marginBottom: 45,
    },
    inputContainer: {
        borderRadius: 6,
        marginBottom: 15,
        height: 50,
        paddingLeft: 5,
    },  
    input: {
        flex: 1,
        fontFamily: 'Lexend-Bold',
        fontSize: 16,
        color: '#9c9c9c'
    },
    button: {
        width: "85%",
        backgroundColor: "#000",
        alignItems: "center",
        justifyContent: "center",
        paddingVertical: 10,
        borderRadius: 6,
        marginBottom: 11,
    },
})

export default styles;