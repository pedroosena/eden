import { StyleSheet } from "react-native";
import colors from "../../../constants/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
    alignItems: "center",
  },
  title: {
    fontFamily: "Lexend-Bold",
    fontSize: 10,
  },
  text: {
    fontFamily: "Lexend-Bold",
    color: "#fff",
  },
  genreSelect: {
    padding: 10,
    borderBottomRightRadius: 20,
    borderTopLeftRadius: 20,
  },

  genreSelected: {
    padding: 10,
    backgroundColor: colors.green,
    borderBottomRightRadius: 20,
    borderTopLeftRadius: 20,
  },
  genreSelectedText: {
    fontFamily: "Lexend-Bold",
    color: "#fff",
    fontSize: 11.5,
  },
  trailPlaceholderContainer: {
    height: 80,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -10,
    marginBottom: 10,
  },
  trailsGradient: {
    position: "absolute",
    right: -10,
    top: 0,
    width: "100%",
    height: "80%",
    zIndex: 10,
  },
});

export default styles;
