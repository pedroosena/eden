import { StyleSheet } from "react-native";
import colors from "../../../../constants/colors";

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 20,
    paddingBottom: 50,
    
  },
  startButtonContainer: {
    backgroundColor: colors.green,
    padding: 15,
    marginTop: 20,
    width: "90%",
    alignItems: "center",
    justifyContent: "center",
    borderTopLeftRadius: 30,
    borderBottomRightRadius: 30,
  },
  description: {
    marginBottom: 10,
    marginTop: 10,
  }
});

export default styles;
