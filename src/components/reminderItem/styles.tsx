import { StyleSheet } from "react-native";
import { hp } from "../../utils/common";

const styles = StyleSheet.create({
  container: {
    marginBottom: hp(1.6),
  },
  firstItemContainer: {
    height: 73,
    backgroundColor: "#7C6956",
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: hp(1),
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },
  descriptionContainer: {
    marginLeft: 5,
  },
  title: {
    color: "#fff",
  },
  priority: {
    fontSize: 10,
    color: "#fff",
  },
});

export default styles;
