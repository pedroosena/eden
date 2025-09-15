import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
  container: {
    borderTopLeftRadius: 35, 
    borderBottomRightRadius: 35, 
    padding: 30, 
    marginVertical: 8,
    width: '100%', 
    height: 125,
    alignSelf: 'center', 
    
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