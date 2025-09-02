import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
  container: {
    backgroundColor: "#EDEDED", 
    borderTopLeftRadius: 35, 
    borderTopRightRadius: 0, 
    borderBottomLeftRadius: 0, 
    borderBottomRightRadius: 35, 
    padding: 30, 
    marginVertical: 10,
    width: '98%', 
    height: '15%',
    alignSelf: 'center', 
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.1,
    shadowRadius: 5,
    elevation: 8,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 5, 
  },
  title: {
    fontSize: 14,
    fontFamily: "Lexend-Bold",
    flex: 1, 
    marginRight: 10, 
    position: "static",
  },
  subtitle: {
    fontSize: 11,
    fontFamily: "Lexend-Regular",
    marginBottom: 0, 
  },
  typeBadge: {
    flexDirection: "row",
    alignItems: "center",
    borderRadius: 15,
    paddingHorizontal: 10,
    paddingVertical: 4,
    color: "#50704D",
    marginTop: -40,
  },
  badgeIndicator: {
    width: 15,
    height: 8,
    borderRadius: 4,
    backgroundColor: "#50704D", 
    marginLeft: 5,
  },
  typeText: {
    color: "#50704D",
    fontSize: 12,
    fontFamily: "Lexend-SemiBold",
  },
    progress: {
        width: '80%',
        marginRight: 4,
        marginLeft: 3,
        height: 7,
    },
    progressContainer: {
        flexDirection: 'row',
        alignItems: 'center',
        marginTop: 8,
    },
      description: {
        color: '#50704D',
        fontSize: 10,
        marginTop: -2,
        marginLeft: 1,
    },
});

export default styles;