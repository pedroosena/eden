import { createNativeStackNavigator } from "@react-navigation/native-stack";
import HomeTabs from "./homeTabs";
import Quiz from "../pages/quiz/Quiz";
import { useEffect } from "react";
import { getSuggestedPlants } from "../../services/plantService";
import { useAuth } from "../contexts/AuthContext";
import { useNavigation } from "@react-navigation/native";
import QuizResults from "../pages/quizResults/QuizResults";
import SearchScreen from "../pages/search/SearchScreen";

const Stack = createNativeStackNavigator();

export default function MainRoutes() {
  const { user } = useAuth();
  const navigation = useNavigation();
  

  useEffect(() => {
    async function fetchSuggestedPlants() {
      if (!user?.id) return;

      const result = await getSuggestedPlants(user?.id);
      console.log("sugestions", result); // aqui você vê se deu certo

      if (result.length == 0) {
        navigation.navigate('MainRoutes', { screen: 'Quiz' })
      }
    }

    fetchSuggestedPlants();
  }, [user?.id]);

  return (
    <Stack.Navigator
      screenOptions={{ headerShown: false }}
      initialRouteName="HomeTabs"
    >
      <Stack.Screen name="Quiz" component={Quiz} />
      <Stack.Screen name="QuizResults" component={QuizResults} />
      <Stack.Screen name="HomeTabs" component={HomeTabs} />
      <Stack.Screen name="Search" component={SearchScreen} />
    </Stack.Navigator>
  );
}
