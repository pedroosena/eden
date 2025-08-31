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
