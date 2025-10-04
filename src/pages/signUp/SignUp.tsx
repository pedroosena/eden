import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  Image,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import React, { useState } from "react";

import { supabase } from "../../lib/supabase";
import { useNavigation } from "@react-navigation/native";

import { useTheme } from "../../contexts/ThemeContext";
import styles from "./styles";
import { Ionicons } from "@expo/vector-icons";

import Icon from "../../../assets/icons";
import ThemedView from "../../components/themedComponents/ThemedView";
import ThemedText from "../../components/themedComponents/ThemedText";
import { translateText } from "../../../services/translateService";

export default function SignUp() {
  const { theme } = useTheme();
  const navigation = useNavigation();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  async function onSubmit() {
    if (name == "" || email == "" || password == "") {
      Alert.alert("Criar conta", "Preencha todos os campos");
      return;
    }

    if (confirmPassword != password) {
      Alert.alert("Criar conta", "As senha devem ser iguais");
      return;
    }

    setLoading(true);
    const {
      data: { session, user },
      error,
    } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          name,
        },
      },
    });

    if (error) {
      const translatedMessageArray = await translateText(
        error.message,
        "EN",
        "PT"
      );

      setLoading(false);
      const translatedMessage =
        translatedMessageArray[0] || "Erro desconhecido ao fazer criar conta.";

      Alert.alert("Erro", translatedMessage);
    }

    setLoading(false);

    console.log(user?.confirmed_at);
    if (user && user.confirmed_at === undefined) {
      Alert.alert(
        "Quase lá!",
        "Sua conta foi criada com sucesso. Por favor, verifique sua caixa de entrada e clique no link de confirmação para poder acessar o aplicativo."
      );

      navigation.goBack();
    } else if (user) {
      navigation.navigate("MainRoutes", { screen: "Quiz" });
    }

    //navigation.navigate("MainRoutes", { screen: "Quiz" });
  }

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : "height"}
      style={{ flex: 1 }}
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
          <View style={styles.iconsContainer}>
            <View style={styles.icons}>
              <TouchableOpacity onPress={() => navigation.goBack()}>
                <Ionicons name="arrow-back" size={35} color={theme.primary} />
              </TouchableOpacity>
              <Icon name="logo" color={theme.primary} />
            </View>
          </View>

          <ThemedText type="title" style={[{ color: theme.primary }]}>
            Cadastro
          </ThemedText>
          <ThemedText type="subtitle">
            Seu jardim com Éden começa aqui!
          </ThemedText>

          <View style={styles.form}>
            <View style={{ width: "100%" }}>
              <ThemedText style={[{ color: theme.primary }]}>Nome</ThemedText>
              <ThemedView type="foreground" style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={name}
                  onChangeText={setName}
                />
              </ThemedView>
            </View>

            <View style={{ width: "100%" }}>
              <ThemedText style={[{ color: theme.primary }]}>E-mail</ThemedText>
              <ThemedView type="foreground" style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={email}
                  onChangeText={setEmail}
                  keyboardType="email-address"
                  autoCapitalize="none"
                />
              </ThemedView>
            </View>

            <View style={{ width: "100%" }}>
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

            <View style={{ width: "100%" }}>
              <ThemedText style={[{ color: theme.primary }]}>
                Confirmação da senha
              </ThemedText>
              <ThemedView type="foreground" style={styles.inputContainer}>
                <TextInput
                  style={styles.input}
                  value={confirmPassword}
                  onChangeText={setConfirmPassword}
                  secureTextEntry
                  autoCapitalize="none"
                  autoCorrect={false}
                />
              </ThemedView>
            </View>

            <TouchableOpacity style={[styles.button]} onPress={onSubmit}>
              {!loading ? (
                <>
                  <ThemedText style={{ color: "#fff" }} type="text">
                    Enviar
                  </ThemedText>
                  <Icon name="arrowRight" height={20} width={20} />
                </>
              ) : (
                <ActivityIndicator size={20} color="#fff" />
              )}
            </TouchableOpacity>
          </View>
        </ThemedView>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}
