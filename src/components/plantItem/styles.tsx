import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    justifyContent: "space-between",
  },
  dateContainer: {
    borderRightWidth: 2,
    width: "25%",
    justifyContent: "center",
    alignItems: "center",
  },
  firstItemContainer: {
    backgroundColor: "#7C6956",
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 20,
    height: 88,
    width: "70%",
    marginBottom: 10,
    justifyContent: "center",
    position: "relative",
  },
  curvedContainer: {
    height: 88,
    width: "70%",
    marginBottom: 10,
    justifyContent: "center",
    position: "relative",
  },
});

export default styles;
