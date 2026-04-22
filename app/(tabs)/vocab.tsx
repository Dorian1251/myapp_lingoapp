import React, { useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, ScrollView, TouchableOpacity } from "react-native";

const vocabData = [
  { category: "Números", icon: "🔢", words: [
    { english: "One", spanish: "Uno" },
    { english: "Two", spanish: "Dos" },
    { english: "Three", spanish: "Tres" },
    { english: "Four", spanish: "Cuatro" },
    { english: "Five", spanish: "Cinco" },
  ]},
  { category: "Colores", icon: "🌈", words: [
    { english: "Red", spanish: "Rojo" },
    { english: "Blue", spanish: "Azul" },
    { english: "Green", spanish: "Verde" },
    { english: "Yellow", spanish: "Amarillo" },
    { english: "Purple", spanish: "Morado" },
  ]},
  { category: "Saludos", icon: "👋", words: [
    { english: "Hello", spanish: "Hola" },
    { english: "Goodbye", spanish: "Adiós" },
    { english: "Thank you", spanish: "Gracias" },
    { english: "Please", spanish: "Por favor" },
    { english: "Sorry", spanish: "Lo siento" },
  ]},
  { category: "Familia", icon: "👨‍👩‍👧", words: [
    { english: "Mother", spanish: "Madre" },
    { english: "Father", spanish: "Padre" },
    { english: "Sister", spanish: "Hermana" },
    { english: "Brother", spanish: "Hermano" },
    { english: "Friend", spanish: "Amigo" },
  ]},
  { category: "Días de la semana", icon: "📅", words: [
    { english: "Monday", spanish: "Lunes" },
    { english: "Tuesday", spanish: "Martes" },
    { english: "Wednesday", spanish: "Miércoles" },
    { english: "Thursday", spanish: "Jueves" },
    { english: "Friday", spanish: "Viernes" },
  ]},
  { category: "Consonantes", icon: "🔤", words: [
    { english: "B - Ball", spanish: "Pelota" },
    { english: "C - Cat", spanish: "Gato" },
    { english: "D - Dog", spanish: "Perro" },
    { english: "F - Fish", spanish: "Pez" },
    { english: "M - Moon", spanish: "Luna" },
  ]},
];

export default function VocabScreen() {
  const [expanded, setExpanded] = useState<string | null>(null);

  const toggleCategory = (category: string) => {
    setExpanded(expanded === category ? null : category);
  };

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.title}>Vocabulary</Text>
        <Text style={styles.subtitle}>Aprende nuevas palabras</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>25</Text>
            <Text style={styles.statLabel}>Palabras{'\n'}aprendidas</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>6</Text>
            <Text style={styles.statLabel}>Categorías</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>85%</Text>
            <Text style={styles.statLabel}>Precisión</Text>
          </View>
        </View>

        {vocabData.map((category) => (
          <View key={category.category} style={styles.categoryCard}>
            <TouchableOpacity
              style={styles.categoryHeader}
              onPress={() => toggleCategory(category.category)}
            >
              <Text style={styles.categoryIcon}>{category.icon}</Text>
              <Text style={styles.categoryTitle}>{category.category}</Text>
              <Text style={styles.categoryCount}>{category.words.length} palabras</Text>
              <Text style={styles.arrow}>{expanded === category.category ? "▼" : "›"}</Text>
            </TouchableOpacity>

            {expanded === category.category && (
              <View style={styles.wordsList}>
                {category.words.map((word, index) => (
                  <View key={index} style={styles.wordItem}>
                    <Text style={styles.wordEnglish}>{word.english}</Text>
                    <Text style={styles.wordSpanish}>{word.spanish}</Text>
                  </View>
                ))}
              </View>
            )}
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 4,
    marginTop: 40,
  },
  subtitle: {
    fontSize: 16,
    color: "#777",
    marginBottom: 20,
  },
  statsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 24,
  },
  statCard: {
    flex: 1,
    backgroundColor: "#dff7c8",
    borderRadius: 16,
    padding: 16,
    marginHorizontal: 4,
    alignItems: "center",
  },
  statNumber: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#58cc02",
  },
  statLabel: {
    fontSize: 10,
    color: "#58cc02",
    textAlign: "center",
    marginTop: 4,
  },
  categoryCard: {
    backgroundColor: "#f7f7f7",
    borderRadius: 16,
    marginBottom: 12,
    overflow: "hidden",
  },
  categoryHeader: {
    flexDirection: "row",
    alignItems: "center",
    padding: 16,
  },
  categoryIcon: {
    fontSize: 24,
    marginRight: 12,
  },
  categoryTitle: {
    flex: 1,
    fontSize: 16,
    fontWeight: "bold",
  },
  categoryCount: {
    fontSize: 12,
    color: "#777",
    marginRight: 8,
  },
  arrow: {
    fontSize: 18,
    color: "#777",
  },
  wordsList: {
    backgroundColor: "#fff",
    paddingHorizontal: 16,
    paddingBottom: 16,
  },
  wordItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#f0f0f0",
  },
  wordEnglish: {
    fontSize: 14,
    fontWeight: "600",
  },
  wordSpanish: {
    fontSize: 14,
    color: "#777",
  },
});