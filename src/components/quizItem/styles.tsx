import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
  question: {
    fontSize: 16,
    fontWeight: "600",
    marginBottom: 8,
    color: "#2d3a2d",
  },
  optionsContainer: {
    flexDirection: "row",
    gap: 6,
    marginTop: '5%'
  },
  option: {
    width:'33%',
    paddingVertical: 16,
    paddingHorizontal: 8,
    borderRadius: 12,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  optionDescription: {
    fontSize: 10,
    color: "#555",
    marginTop: 4,
  },
  selectedText: {
    color: "#fff",
  },
});


export default styles;