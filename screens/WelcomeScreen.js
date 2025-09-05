import React from "react";
import { View, Text, TouchableOpacity, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function WelcomeScreen({ navigation }) {
  return (
    <LinearGradient colors={["#00c6ff", "#0072ff"]} style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.heading}>Welcome in Cortexis</Text>
        <Text style={styles.subheading}>Week 2 🚀</Text>

        {/* Visit Dice Button */}
        <TouchableOpacity
          style={styles.button}
          onPress={() => navigation.navigate("Dice")}
        >
          <Text style={styles.buttonText}>Visit Dice</Text>
        </TouchableOpacity>

        {/* Logout Button */}
        <TouchableOpacity
          style={[styles.button, styles.logoutButton]}
          onPress={() => navigation.navigate("Login")}
        >
          <Text style={styles.buttonText}>Logout</Text>
        </TouchableOpacity>
      </View>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  card: {
    width: "90%",
    padding: 30,
    borderRadius: 20,
    backgroundColor: "rgba(255,255,255,0.15)",
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.3)",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    elevation: 8,
  },
  heading: { fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 10 },
  subheading: { fontSize: 18, color: "#eee", marginBottom: 30, textAlign: "center" },
  button: {
    backgroundColor: "#4facfe",
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    marginBottom: 15,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 6,
  },
  logoutButton: { backgroundColor: "#ff5e62" },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
});
