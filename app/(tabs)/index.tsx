import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, TouchableOpacity, ActivityIndicator, ScrollView } from "react-native";
import { useRouter } from "expo-router";
import { getCourses } from "../../services/api";

interface Course {
  id: number;
  title: string;
  language: string;
  units: { id: number; title: string }[];
}

export default function HomeScreen() {
  const router = useRouter();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCourses = async () => {
    setLoading(true);
    setError("");
    try {
      const data = await getCourses();
      const filtered = data.filter((c: Course) => c.units && c.units.length > 0);
      setCourses(filtered);
    } catch (err: any) {
      setError("No se pudo conectar al servidor");
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadCourses();
  }, []);

  const getCourseColor = (index: number) => {
    const colors = ["#dff7c8", "#ffeaa7", "#dfe6e9", "#fab1a0", "#74b9ff"];
    return colors[index % colors.length];
  };

  const getCourseEmoji = (index: number) => {
    const emojis = ["🇺🇸", "🇪🇸", "🇫🇷", "🇩🇪", "🇮🇹"];
    return emojis[index % emojis.length];
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#58cc02" />
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.errorContainer}>
        <Text style={styles.errorIcon}>⚠️</Text>
        <Text style={styles.errorText}>{error}</Text>
        <TouchableOpacity style={styles.retryButton} onPress={loadCourses}>
          <Text style={styles.retryText}>Reintentar</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container} showsVerticalScrollIndicator={false}>
      <Text style={styles.title}>Learn English</Text>
      <Text style={styles.subtitle}>Selecciona un curso</Text>

      <View style={styles.coursesGrid}>
        {courses.map((course, index) => (
          <TouchableOpacity
            key={course.id}
            style={[styles.courseCircle, { backgroundColor: getCourseColor(index) }]}
            onPress={() => router.push(`/course/${course.id}` as any)}
          >
            <Text style={styles.courseEmoji}>{getCourseEmoji(index)}</Text>
            <Text style={styles.courseTitle} numberOfLines={2}>{course.title}</Text>
            <Text style={styles.courseUnits}>{course.units.length} unidades</Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Continuar Aprendiendo</Text>
        <TouchableOpacity style={styles.continueCard}>
          <View style={styles.continueIcon}>
            <Text>📖</Text>
          </View>
          <View style={styles.continueContent}>
            <Text style={styles.continueTitle}>Inglés Básico</Text>
            <Text style={styles.continueProgress}>Unit 1 • Lección 2</Text>
          </View>
          <Text style={styles.continueArrow}>›</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Tu Racha</Text>
        <View style={styles.streakCard}>
          <Text style={styles.streakEmoji}>🔥</Text>
          <View style={styles.streakContent}>
            <Text style={styles.streakDays}>3 días</Text>
            <Text style={styles.streakText}>¡Mantén tu racha!</Text>
          </View>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    paddingTop: 20,
    paddingHorizontal: 20,
  },
  loadingContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  errorContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },
  errorIcon: {
    fontSize: 48,
    marginBottom: 16,
  },
  errorText: {
    fontSize: 16,
    color: "#777",
    textAlign: "center",
    marginBottom: 20,
  },
  retryButton: {
    backgroundColor: "#58cc02",
    paddingHorizontal: 24,
    paddingVertical: 14,
    borderRadius: 16,
  },
  retryText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  title: {
    fontSize: 28,
    fontWeight: "bold",
    marginBottom: 4,
  },
  subtitle: {
    fontSize: 16,
    color: "#777",
    marginBottom: 24,
  },
  coursesGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    marginBottom: 30,
  },
  courseCircle: {
    width: "48%",
    aspectRatio: 1,
    borderRadius: 100,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
    padding: 10,
  },
  courseEmoji: {
    fontSize: 40,
    marginBottom: 8,
  },
  courseTitle: {
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 4,
  },
  courseUnits: {
    fontSize: 12,
    color: "#666",
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
  },
  continueCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#dff7c8",
    padding: 16,
    borderRadius: 16,
  },
  continueIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    backgroundColor: "#fff",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 12,
  },
  continueContent: {
    flex: 1,
  },
  continueTitle: {
    fontSize: 16,
    fontWeight: "bold",
  },
  continueProgress: {
    fontSize: 14,
    color: "#666",
  },
  continueArrow: {
    fontSize: 24,
    color: "#58cc02",
  },
  streakCard: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffeaa7",
    padding: 20,
    borderRadius: 16,
  },
  streakEmoji: {
    fontSize: 40,
    marginRight: 16,
  },
  streakContent: {
    flex: 1,
  },
  streakDays: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#e17055",
  },
  streakText: {
    fontSize: 14,
    color: "#666",
  },
});