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
    gap: 12,
    marginTop: '5%'
  },
  option: {
    width:'30%',
    padding: 16,
    borderRadius: 12,
  },
  optionTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
  },
  optionDescription: {
    fontSize: 12,
    color: "#555",
    marginTop: 4,
  },
  selectedText: {
    color: "#fff",
  },
});


export default styles;