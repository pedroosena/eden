import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Home from "../pages/home/Home";
import Quiz from "../pages/quiz/Quiz";

const Stack = createNativeStackNavigator();

export default function HomeStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeScreen" component={Home} />
      <Stack.Screen name="Quiz" component={Quiz} />
    </Stack.Navigator>
  );
}
