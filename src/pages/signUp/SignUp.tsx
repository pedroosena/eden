import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import React, { useState } from "react";

import { useNavigation } from "@react-navigation/native";

import ThemedView from "../../components/themedComponents/ThemedView";
import ThemedText from "../../components/themedComponents/ThemedText";

import styles from "./styles";
import { useTheme } from "../../contexts/ThemeContext";
import colors from "../../../constants/colors";
import { supabase } from "../../lib/supabase";
import Icon from "../../../assets/icons";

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
    const { data: { session }, error, } = await supabase.auth.signUp({
      email: email,
      password: password,
      options: {
        data: {
          name,
        },
      },
    });

    setLoading(false);

    //console.log(session)

    if (error) Alert.alert(error.message);
    navigation.navigate("Home", { screen: "Quiz" });

    
  }

  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title" style={[{ color: theme.primary }]}>
        Cadastro
      </ThemedText>
      <ThemedText type="subtitle">Seu jardim com Éden começa aqui!</ThemedText>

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
  );
}
