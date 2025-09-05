import React, { useState, useRef } from "react";
import { View, Text, TouchableOpacity, StyleSheet, Animated } from "react-native";
import { LinearGradient } from "expo-linear-gradient";

export default function DiceScreen({ navigation }) {
  const [dice, setDice] = useState(1);
  const spinValue = useRef(new Animated.Value(0)).current;

  const rollDice = () => {
    Animated.sequence([
      Animated.timing(spinValue, { toValue: 1, duration: 500, useNativeDriver: true }),
      Animated.timing(spinValue, { toValue: 0, duration: 500, useNativeDriver: true }),
    ]).start();

    let rolls = 10;
    let interval = setInterval(() => {
      const random = Math.floor(Math.random() * 6) + 1;
      setDice(random);
      rolls--;
      if (rolls === 0) clearInterval(interval);
    }, 100);
  };

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  });

  const renderDots = () => {
    switch (dice) {
      case 1:
        return <View style={styles.dotCenter} />;
      case 2:
        return (
          <>
            <View style={[styles.dot, { top: 20, left: 20 }]} />
            <View style={[styles.dot, { bottom: 20, right: 20 }]} />
          </>
        );
      case 3:
        return (
          <>
            <View style={[styles.dot, { top: 20, left: 20 }]} />
            <View style={styles.dotCenter} />
            <View style={[styles.dot, { bottom: 20, right: 20 }]} />
          </>
        );
      case 4:
        return (
          <>
            <View style={[styles.dot, { top: 20, left: 20 }]} />
            <View style={[styles.dot, { top: 20, right: 20 }]} />
            <View style={[styles.dot, { bottom: 20, left: 20 }]} />
            <View style={[styles.dot, { bottom: 20, right: 20 }]} />
          </>
        );
      case 5:
        return (
          <>
            <View style={[styles.dot, { top: 20, left: 20 }]} />
            <View style={[styles.dot, { top: 20, right: 20 }]} />
            <View style={styles.dotCenter} />
            <View style={[styles.dot, { bottom: 20, left: 20 }]} />
            <View style={[styles.dot, { bottom: 20, right: 20 }]} />
          </>
        );
      case 6:
        return (
          <>
            <View style={[styles.dot, { top: 20, left: 20 }]} />
            <View style={[styles.dot, { top: 20, right: 20 }]} />
            <View style={[styles.dot, { top: "50%", left: 20, marginTop: -10 }]} />
            <View style={[styles.dot, { top: "50%", right: 20, marginTop: -10 }]} />
            <View style={[styles.dot, { bottom: 20, left: 20 }]} />
            <View style={[styles.dot, { bottom: 20, right: 20 }]} />
          </>
        );
      default:
        return null;
    }
  };

  return (
    <LinearGradient colors={["#ff9966", "#ff5e62"]} style={styles.container}>
      {/* 🔙 Floating Back Button */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>⬅ Back</Text>
      </TouchableOpacity>

      <Text style={styles.title}>🎲 Dice Roll Simulator</Text>

      <Animated.View style={[styles.dice, { transform: [{ rotate: spin }] }]}>
        {renderDots()}
      </Animated.View>

      <TouchableOpacity style={styles.button} onPress={rollDice}>
        <Text style={styles.buttonText}>Roll Dice</Text>
      </TouchableOpacity>
    </LinearGradient>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: "center", alignItems: "center" },
  title: { fontSize: 28, fontWeight: "bold", color: "#fff", marginBottom: 30, marginTop: 80 },
  dice: {
    width: 160,
    height: 160,
    backgroundColor: "rgba(255,255,255,0.25)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    marginBottom: 40,
    shadowColor: "#000",
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  dot: { width: 18, height: 18, backgroundColor: "#fff", borderRadius: 9, position: "absolute" },
  dotCenter: { width: 18, height: 18, backgroundColor: "#fff", borderRadius: 9 },
  button: {
    backgroundColor: "#ff5e62",
    paddingVertical: 15,
    paddingHorizontal: 60,
    borderRadius: 30,
    shadowColor: "#000",
    shadowOpacity: 0.4,
    shadowRadius: 6,
    elevation: 6,
  },
  buttonText: { color: "#fff", fontSize: 18, fontWeight: "bold" },
  backButton: {
    position: "absolute",
    top: 40,
    left: 20,
    paddingVertical: 8,
    paddingHorizontal: 14,
    backgroundColor: "rgba(255,255,255,0.3)",
    borderRadius: 20,
    borderWidth: 1,
    borderColor: "rgba(255,255,255,0.4)",
  },
  backButtonText: { color: "#fff", fontSize: 16, fontWeight: "bold" },
});
