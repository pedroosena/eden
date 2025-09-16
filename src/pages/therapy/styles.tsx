import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 25,
    alignItems: 'center',
  },
  title: {
    fontFamily: "Lexend-Bold",
    fontSize: 10,
  },
  text: {
    fontFamily: "Lexend-Bold",
    color: "#fff",
  },
      trailPlaceholderContainer: {
        height: 80,
        justifyContent: "center",
        alignItems: "center",
        marginTop: -10,
        marginBottom: 10,
    }
});

export default styles;