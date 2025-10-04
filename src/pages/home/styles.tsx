import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  trailPlaceholderContainer: {
    height: 80,
    justifyContent: "center",
    alignItems: "center",
    marginTop: -10,
    marginBottom: 10,
  },
  remindersPopoverContaier: {
    padding: 10,
    elevation: 25,
  },
  reminderFilterContainer: {
    width: 80,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 5,
    borderRadius: 5,
    marginBottom: 8,
  },
   trailsGradient: {
    position: 'absolute',
    right: -10,
    top: 0,
    width: "100%",
    height: "80%",
    zIndex: 10
  },
});

export default styles;
