import { StyleSheet } from "react-native";
import colors from "../../../constants/colors";

const styles = StyleSheet.create({
  container: {
    paddingTop: 80,
  },
  button: {
    backgroundColor: colors.green,
    paddingHorizontal: 10,
    flexDirection: "row",
    gap: 5,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 10,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    alignSelf: "flex-end",
  },
  plantList: {
    height: "63%",
    flexGrow: 0,
    marginBottom: 20,
  },
});

export default styles;
