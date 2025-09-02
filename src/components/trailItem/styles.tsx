import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
    horizontalContainer: {
        height: 85,
        width: 200,
        marginRight: 15,
        padding: 10,
        justifyContent: 'center',
        borderRadius: 3,
        marginBottom: 27,
    },
    verticalContainer: {
        height: 100,
        width: '100%',
        marginBottom: 15,
        padding: 20,
        justifyContent: 'center',
        borderRadius: 3,
    },
    description: {
        color: '#50704D',
        fontSize: 10,
        marginTop: -2,
        marginLeft: 1,
    },
    progress: {
        width: '80%',
        marginRight: 4,
        marginLeft: 3,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    }
})

export default styles;