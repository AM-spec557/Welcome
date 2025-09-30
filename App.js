import React, { useState } from "react";
import { View, Text, TextInput, Button, StyleSheet } from "react-native";

export default function App() {
  // State for name input and greeting
  const [name, setName] = useState("");
  const [greeting, setGreeting] = useState("");

  // Function that creates greeting
  const handleGreet = () => {
    if (name.trim() !== "") {
      setGreeting(`Hello, ${name}! Welcome to MAST5112.`);
    } else {
      setGreeting("Please enter your name first.");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome Message App</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your name"
        value={name}
        onChangeText={setName}
      />

      <Button title="Greet Me" onPress={handleGreet} />

      {greeting !== "" && <Text style={styles.greeting}>{greeting}</Text>}
    </View>
  );
}

// Styling
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
    backgroundColor: "#f0f8ff",
  },
  title: {
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 20,
    color: "#333",
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 10,
    width: "80%",
    marginBottom: 20,
    backgroundColor: "#fff",
  },
  greeting: {
    marginTop: 20,
    fontSize: 20,
    fontWeight: "500",
    color: "green",
  },
});