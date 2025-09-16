import { StyleSheet } from "react-native";
import colors from "../../../../constants/colors";

const styles = StyleSheet.create({
  container: {
    padding: 30,
    paddingTop: 20,
    width: "100%"
  },
  title: {
    fontSize: 25,
  },
  searchContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 5,
    marginTop: 20,
    marginBottom: 20,
  },
  searchBarContainer: {
    flexDirection: "row",
    width: "70%",
    height: 45,
    paddingHorizontal: 10,
    alignItems: "center",
    borderRadius: 6,
  },
  input: {
    flex: 1,
    fontFamily: "Lexend-Bold",
    fontSize: 16,
    color: "#9c9c9c",
  },
  filterContainer: {
    backgroundColor: colors.green,
    borderRadius: 6,
    width: 45,
    alignItems: "center",
    justifyContent: "center",
  },
  filterPopoverContaier: {
    padding: 15,
  },
});

export default styles;
