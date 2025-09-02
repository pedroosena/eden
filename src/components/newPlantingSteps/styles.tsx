import { StyleSheet } from "react-native";
import colors from "../../../constants/colors";

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  optionsContainer: {
    flexDirection: "row",
    gap: 20,
    marginTop: 30,
    marginBottom: 20,
  },
  optionButtonContainer: {
    backgroundColor: colors.green,
    height: 100,
    width: 150,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 6,
  },
  continueButton: {
    backgroundColor: colors.green,
    flexDirection: "row",
    gap: 5,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    paddingVertical: 10,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    alignSelf: "flex-end",
    paddingHorizontal: 15,
  },
  backButton: {
    backgroundColor: colors.green,
    flexDirection: "row",
    gap: 5,
    alignItems: "flex-start",
    justifyContent: "flex-start",
    paddingVertical: 10,
    borderTopLeftRadius: 10,
    borderBottomRightRadius: 10,
    paddingHorizontal: 15,
  },
});

export default styles;
