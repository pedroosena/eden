import { StyleSheet } from "react-native";
import colors from "../../../../constants/colors";

const styles = StyleSheet.create({
  container: {
    padding: 20,
    paddingTop: 20,
    paddingBottom: 50,
  },
  loadingContainer: {
    justifyContent: "center",
    alignItems: "center",
    height: 300, // Altura fixa para manter o modal visível
  },
  image: {
    width: "100%",
    height: 125,
    borderRadius: 20,
    marginBottom: 10,
    marginTop: 20,
  },
  line: {
    backgroundColor: "#BFBFBF",
    height: 1,
    marginTop: 25,
    marginBottom: 25,
    borderRadius: 5,
  },
  guideContainer: {
    marginBottom: 10,
  },
  guideHeader: {
    justifyContent: "space-between",
    width: "100%",
    flexDirection: "row",
  },
});

export default styles;
