import { StyleSheet } from "react-native";


const styles = StyleSheet.create({
  container: {
    // Aumentando a largura e diminuindo a altura, e corrigindo as bordas
    backgroundColor: "#EDEDED", 
    borderTopLeftRadius: 35, // Borda superior esquerda arredondada
    borderTopRightRadius: 0, // Borda superior direita reta
    borderBottomLeftRadius: 0, // Borda inferior esquerda reta
    borderBottomRightRadius: 35, // Borda inferior direita arredondada
    padding: 30, // Reduzindo o padding para diminuir a altura
    marginVertical: 10,
    width: '98%', // Aumentando a largura para 95% da tela
    height: '15%',
    alignSelf: 'center', // Centralizando o componente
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
    marginBottom: 5, // Espaço entre o header e o subtítulo
  },
  title: {
    fontSize: 14,
    fontFamily: "Lexend-Bold",
    flex: 1, // Permite que o texto ocupe o espaço disponível
    marginRight: 10, // Espaço entre o título e a badge
    position: "static",
  },
  subtitle: {
    fontSize: 11,
    fontFamily: "Lexend-Regular",
    marginBottom: 0, // Espaço entre o subtítulo e a barra de progresso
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
    backgroundColor: "#50704D", // Cor do círculo, pode ser ajustado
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