import { StyleSheet } from "react-native";

const styles = (Colors) => StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 25,
    paddingHorizontal: 20, // Adicionado para espaçamento lateral
  },
  title: {
    fontFamily: "Lexend-Bold",
    fontSize: 18,
    color: Colors.title,
  },
  text: {
    fontFamily: "Lexend-Bold",
    color: "#fff",
  },
});

export default styles;