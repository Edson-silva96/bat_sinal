import React, { useState } from "react";
import { View, TextInput, Button, StyleSheet, Alert } from "react-native";
import * as MailComposer from "expo-mail-composer";

export const MyForm = () => {
  const [form, setForm] = useState({
    nome: "",
    email: "",
    telefone: "",
    mensagem: "",
  });

  const handleChange = (field: string, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async () => {
    const { nome, email, telefone, mensagem } = form;

    if (!nome || !email || !telefone || !mensagem) {
      Alert.alert("Erro", "Preencha todos os campos antes de enviar.");
      return;
    }

    try {
      const isAvailable = await MailComposer.isAvailableAsync();
      if (!isAvailable) {
        Alert.alert("Erro", "O serviço de e-mail não está disponível neste dispositivo.");
        return;
      }

      await MailComposer.composeAsync({
        recipients: ["destinatario@exemplo.com"], // Trocar pelo e-mail que vai receber
        subject: "Novo formulário preenchido",
        body: `
          Nome: ${nome}
          Email: ${email}
          Telefone: ${telefone}
          Mensagem: ${mensagem}
        `,
      });

      Alert.alert("Sucesso", "E-mail aberto no aplicativo padrão.");
    } catch (error) {
      console.error(error);
      Alert.alert("Erro", "Não foi possível enviar o e-mail.");
    }
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Nome"
        value={form.nome}
        onChangeText={(text) => handleChange("nome", text)}
      />
      <TextInput
        style={styles.input}
        placeholder="Email"
        value={form.email}
        onChangeText={(text) => handleChange("email", text)}
        keyboardType="email-address"
      />
      <TextInput
        style={styles.input}
        placeholder="Telefone"
        value={form.telefone}
        onChangeText={(text) => handleChange("telefone", text)}
        keyboardType="phone-pad"
      />
      <TextInput
        style={styles.input}
        placeholder="Mensagem"
        value={form.mensagem}
        onChangeText={(text) => handleChange("mensagem", text)}
        multiline
      />
      <Button title="Enviar" onPress={handleSubmit} />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
    gap: 10,
    marginTop: 20,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    padding: 10,
    borderRadius: 8,
    backgroundColor: "#fff",
  },
});
