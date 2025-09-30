import { StyleSheet } from "react-native";
import colors from "../../../constants/colors";

const styles = StyleSheet.create({
  header: {
    flexDirection: "row",
    gap: 10
  },
  titleContainer: {
    marginBottom: 20,
    flexShrink: 1,
  },
  title: {
    fontSize: 23,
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
    paddingBottom: 10,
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
