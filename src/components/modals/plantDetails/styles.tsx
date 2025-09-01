import { StyleSheet } from "react-native";
import colors from "../../../../constants/colors";

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
  },
  titleContainer: {
    marginBottom: 20,
  },
  title: {
    marginBottom: -10,
    fontSize: 25,
  },
  image: {
    width: "100%",
    height: 125,
    borderRadius: 20,
    marginBottom: 20,
  },
  buttonContainer: {
    width: "100%",
    alignItems: "center",
    justifyContent: "center",
    position: "absolute",
    bottom: 0,
    paddingBottom: 20,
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
});

export default styles;
