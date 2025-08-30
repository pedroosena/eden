import { createNativeStackNavigator } from "@react-navigation/native-stack";

import Index from "../pages";
import MainRoutes from "./mainRoutes";
import LoginRoutes from "./loginRoutes";
import { AuthProvider, useAuth } from "../contexts/AuthContext";
import { useEffect } from "react";
import { supabase } from "../lib/supabase";
import { useNavigation } from "@react-navigation/native";
import { getUserData } from "../../services/userService";

import { StackActions } from "@react-navigation/native";

const Stack = createNativeStackNavigator();

export default function Routes() {
  const { setAuth, setUserData, user } = useAuth();
  const navigation = useNavigation();

  useEffect(() => {
    supabase.auth.onAuthStateChange((_event, session) => {

        //console.log("session", session)

      if (session) {
        setAuth(session.user);
        updateUserData(session?.user);
        navigation.dispatch(StackActions.replace("MainRoutes"));
        return;
      } else {
        setAuth(null);
        navigation.dispatch(StackActions.replace("LoginRoutes"));
      }
    });
  }, []);

  async function updateUserData(user) {
    let res = await getUserData(user?.id);
    if (res.success) setUserData(res.data); 
  }

  return (
    
      <Stack.Navigator
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen name="Index" component={Index} />
        <Stack.Screen name="LoginRoutes" component={LoginRoutes} />
        <Stack.Screen name="MainRoutes" component={MainRoutes} />
      </Stack.Navigator>
  );
}
