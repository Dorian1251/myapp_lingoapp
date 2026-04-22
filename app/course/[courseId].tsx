import React, { useEffect, useState } from "react";
import { View, Text, StyleSheet, SafeAreaView, FlatList, TouchableOpacity, ActivityIndicator } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { getCourseDetail } from "../../services/api";

interface Course {
  id: number;
  title: string;
  language: string;
  units: Unit[];
}

interface Unit {
  id: number;
  title: string;
  lessons: Lesson[];
}

interface Lesson {
  id: number;
  title: string;
  questions: Question[];
}

interface Question {
  id: number;
  text: string;
}

export default function CourseScreen() {
  const { courseId } = useLocalSearchParams();
  const router = useRouter();
  const [course, setCourse] = useState<Course | null>(null);
  const userId = 1;

  useEffect(() => {
    loadCourse();
  }, []);

  const loadCourse = async () => {
    try {
      const data = await getCourseDetail(Number(courseId));
      setCourse(data);
    } catch (error) {
      console.log(error);
    }
  };

  if (!course) {
    return (
      <SafeAreaView style={styles.container}>
        <ActivityIndicator size="large" color="#58cc02" />
      </SafeAreaView>
    );
  }

  const renderLesson = ({ item }: { item: Lesson }) => (
    <TouchableOpacity
      style={styles.lessonCard}
      onPress={() => router.push(`/lesson/${item.id}?userId=${userId}` as any)}
    >
      <Text style={styles.lessonTitle}>{item.title}</Text>
      <Text style={styles.lessonCount}>
        {item.questions?.length || 0} preguntas
      </Text>
    </TouchableOpacity>
  );

  const renderUnit = ({ item }: { item: Unit }) => (
    <View style={styles.unitContainer}>
      <Text style={styles.unitTitle}>{item.title}</Text>
      <FlatList
        data={item.lessons}
        keyExtractor={(lesson) => lesson.id.toString()}
        renderItem={renderLesson}
        scrollEnabled={false}
      />
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>{course.title}</Text>
      <Text style={styles.subtitle}>Selecciona una lección</Text>

      <FlatList
        data={course.units}
        keyExtractor={(unit) => unit.id.toString()}
        renderItem={renderUnit}
      />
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
    fontSize: 26,
    fontWeight: "bold",
    marginBottom: 4,
    marginTop: 40,
  },
  subtitle: {
    fontSize: 16,
    color: "#777",
    marginBottom: 20,
  },
  unitContainer: {
    marginBottom: 24,
  },
  unitTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    color: "#58cc02",
  },
  lessonCard: {
    backgroundColor: "#f3f3f3",
    padding: 16,
    borderRadius: 14,
    marginBottom: 10,
    marginLeft: 12,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  lessonTitle: {
    fontSize: 16,
    fontWeight: "600",
  },
  lessonCount: {
    fontSize: 14,
    color: "#777",
  },
});