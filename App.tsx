import React, { useState } from "react";
import { View, StyleSheet, SafeAreaView } from "react-native";
import { MyImage } from "./components/MyImage";
import { MyButton } from "./components/MyButton";
import { MyForm } from "./components/MyForm";

export default function App() {
  const [showForm, setShowForm] = useState(false);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.content}>
        {!showForm && (
          <>
            <MyImage />
            <MyButton title="Mostrar Formulário" onPress={() => setShowForm(true)} />
          </>
        )}
        {showForm && <MyForm />}
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f6fa",
    padding: 20,
  },
  content: {
    flex: 1,
    justifyContent: "center",
  },
});
