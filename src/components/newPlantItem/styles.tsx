import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    marginBottom: 15,
    flexDirection: "row",
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  loadingContainer: {
    marginBottom: 15,
    justifyContent: "center",
    alignItems: "center",
    height: 90,
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 20,
  },
  image: {
    height: 95,
    width: 95,
    resizeMode: "cover",
    borderRadius: 6,
    borderTopLeftRadius: 20,
    borderBottomLeftRadius: 0,
  },
  infoContainer: {
    paddingHorizontal: 8,
    marginTop: 5,
    width: "100%",
    flexShrink: 1,
  },
});
export default styles;
