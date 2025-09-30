import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  ActivityIndicator,
  Platform,
} from "react-native";
import React, { useContext, useState } from "react";

import ThemedView from "../../components/themedComponents/ThemedView";
import ThemedText from "../../components/themedComponents/ThemedText";

import styles from "./styles";
import { ThemeContext, useTheme } from "../../contexts/ThemeContext";
import colors from "../../../constants/colors";
import { useNavigation } from "@react-navigation/native";
import { supabase } from "../../lib/supabase";
import LightCompleteLogo from "../../../assets/svg/LightCompleteLogo";
import DarkCompleteLogo from "../../../assets/svg/DarkCompleteLogo";
import { ScrollView } from "react-native-gesture-handler";
import { translateText } from "../../../services/translateService";

export default function SignIn() {
  const { theme } = useTheme();
  const { currentTheme } = useContext(ThemeContext);
  const navigation = useNavigation();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    if (email == "" || password == "") {
      Alert.alert("Criar conta", "Preencha todos os campos");
      return;
    }

    setLoading(true);

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      const translatedMessageArray = await translateText(
        error.message,
        "EN",
        "PT"
      );

      setLoading(false);
      const translatedMessage =
        translatedMessageArray[0] || "Erro desconhecido ao fazer login.";

      Alert.alert("Login", translatedMessage);
    }

    setLoading(false);
  }

  if (loading) {
    return (
      <ThemedView style={styles.container}>
        {currentTheme === "light" ? (
          <LightCompleteLogo />
        ) : (
          <DarkCompleteLogo />
        )}
      </ThemedView>
    );
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1, backgroundColor: theme.background }}
    >
      <ScrollView
        contentContainerStyle={{
          flexGrow: 1,
          backgroundColor: theme.background,
        }}
        style={{ backgroundColor: theme.background }}
        showsVerticalScrollIndicator={false}
      >
        <ThemedView style={styles.container}>
          <View style={styles.logoContainer}>
            {currentTheme === "light" ? (
              <LightCompleteLogo />
            ) : (
              <DarkCompleteLogo />
            )}
          </View>

          <View style={{ width: "85%" }}>
            <ThemedText style={[{ color: theme.primary }]}>E-mail</ThemedText>
            <ThemedView type="foreground" style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
              />
            </ThemedView>
          </View>

          <View style={{ width: "85%", marginBottom: 15 }}>
            <ThemedText style={[{ color: theme.primary }]}>Senha</ThemedText>
            <ThemedView type="foreground" style={styles.inputContainer}>
              <TextInput
                style={styles.input}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
              />
            </ThemedView>
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: theme.primary }]}
            onPress={onSubmit}
          >
            <ThemedText style={{ color: "#fff" }}>Entrar</ThemedText>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: colors.brown }]}
            onPress={() => navigation.navigate("SignUp")}
          >
            <ThemedText style={{ color: "#fff" }}>Cadastrar</ThemedText>
          </TouchableOpacity>

          {/*<TouchableOpacity
        style={[styles.button, { backgroundColor: theme.foreground }]}
        onPress={onSubmit}
      >
        <ThemedText>Entrar com google</ThemedText>
      </TouchableOpacity>*/}
        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
