import { StyleSheet } from "react-native";
import colors from "../../../../constants/colors";

const styles = StyleSheet.create({
    container: {
        padding: 20,
        paddingTop: 20,
    
    },
    title: {
        fontSize: 22,
        marginBottom: 30,   
      
    },
    buttonContainer: {
        backgroundColor: colors.green,
        width: 32,
        height: 27,
        borderRadius: 5,
        justifyContent: 'center',
        alignItems: 'center',
        marginRight: 5,
     
        
    },
})

export default styles;