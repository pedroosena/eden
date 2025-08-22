import { createNativeStackNavigator } from "@react-navigation/native-stack";
import SignIn from "../pages/signIn/SignIn";
import SignUp from "../pages/signUp/SignUp";

const Stack = createNativeStackNavigator();

export default function LoginRoutes() {
    return (
        <Stack.Navigator
            screenOptions={{
                headerShown: false,
            }}    
        >
            <Stack.Screen name="SignIn" component={SignIn}/>
            <Stack.Screen name="SignUp" component={SignUp}/>
        </Stack.Navigator>
    )
}