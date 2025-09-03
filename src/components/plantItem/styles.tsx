import { StyleSheet } from "react-native";

const styles = StyleSheet.create({
  container: {
    marginBottom: 8,
    width: '70%',
    
  },
  firstItemContainer: {

    backgroundColor: "#7C6956",
    borderTopLeftRadius: 20,
    borderBottomRightRadius: 20,
    marginBottom: 10,
    width: '70%',
  },
  content: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingHorizontal: 15,
    paddingVertical: 20,
    
  },
  descriptionContainer: {
    marginLeft: 5,
  },
  title: {
    color: "#fff",
    fontSize:16,
    marginTop: -5,
  },
  priority: {
    fontSize: 10,
    marginTop: -5,
    color: "#fff",
  },
  checkboxContainer: {
    marginLeft: 25,
    backgroundColor: "#fff",
    height: 20,
    width: 20,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 2,
  },
});

export default styles;
