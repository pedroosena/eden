import { StyleSheet } from "react-native";
import colors from "../../../constants/colors";

const styles = StyleSheet.create({
  container: {
    paddingTop: 80,
  },
  form: {
    gap: 20,
    marginTop: 40,
  },
  inputContainer: {
    borderRadius: 6,
    paddingLeft: 5,
    height: 45,
  },
  input: {
    flex: 1,
    fontFamily: "Lexend-Bold",
    fontSize: 16,
    color: "#9c9c9c",
  },
  button: {
    width: "30%",
    backgroundColor: colors.green,
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    alignSelf: "flex-end",
  },
});

export default styles;
