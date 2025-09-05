import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function LoginScreen({ navigation }) {
    const [focused, setFocused] = useState("");

    return (
        <LinearGradient colors={["#6dd5ed", "#2193b0"]} style={styles.container}>
            {/* Glassy Card */}
            <View style={styles.card}>
                {/* Logo */}
                <Image source={require("../assets/logo.png")} style={styles.logo} />

                <Text style={styles.title}>Welcome Back 👋</Text>
                <Text style={styles.subtitle}>Login to continue</Text>

                {/* Username */}
                <TextInput
                    placeholder="Email"
                    placeholderTextColor="#eee"  // Use light gray instead of white
                    style={[styles.input, focused === "email" && { borderColor: "#4facfe" }]}
                    onFocus={() => setFocused("email")}
                    onBlur={() => setFocused("")}
                />


                {/* Password */}
                <TextInput
                    placeholder="Password"
                    placeholderTextColor="#eee"
                    secureTextEntry
                    style={[styles.input, focused === "password" && { borderColor: "#4facfe" }]}
                    onFocus={() => setFocused("password")}
                    onBlur={() => setFocused("")}
                />


                {/* Login Button */}
                <TouchableOpacity style={styles.button} onPress={() => navigation.navigate("Welcome")}>
                    <Text style={styles.buttonText}>Login</Text>
                </TouchableOpacity>

                {/* Forgot Password */}
                <TouchableOpacity>
                    <Text style={styles.link}>Forgot Password?</Text>
                </TouchableOpacity>
            </View>
        </LinearGradient>
    );
}

const styles = StyleSheet.create({
    container: { flex: 1, justifyContent: "center", alignItems: "center" },
    card: {
        width: "90%",
        padding: 25,
        borderRadius: 20,
        backgroundColor: "rgba(255,255,255,0.15)",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.3)",
        alignItems: "center",
        shadowColor: "#000",
        shadowOpacity: 0.2,
        shadowRadius: 10,
        elevation: 8,
    },
    logo: { width: 90, height: 90, marginBottom: 20 },
    title: { fontSize: 26, fontWeight: "bold", color: "#fff" },
    subtitle: { fontSize: 16, color: "#eee", marginBottom: 20 },
    input: {
        width: "100%",
        borderWidth: 1,
        borderColor: "rgba(255,255,255,0.4)",
        borderRadius: 12,
        padding: 14,
        marginBottom: 15,
        backgroundColor: "rgba(255,255,255,0.25)",
        color: "#fff",
    },
    button: {
        backgroundColor: "#4facfe",
        padding: 15,
        borderRadius: 25,
        width: "100%",
        alignItems: "center",
        marginTop: 10,
        shadowColor: "#000",
        shadowOpacity: 0.3,
        shadowRadius: 6,
        elevation: 6,
    },
    buttonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
    link: { marginTop: 15, color: "#fff", fontSize: 14, fontWeight: "600" },
});
