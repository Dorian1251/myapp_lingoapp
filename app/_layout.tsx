import "react-native-gesture-handler";
import { Stack } from "expo-router";

export default function App() {
  return (
    <Stack
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* Pantallas de autenticación */}
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      
      {/* Tabs principales */}
      <Stack.Screen name="(tabs)" />
      
      {/* Pantallas del curso */}
      <Stack.Screen name="course/[courseId]" />
      <Stack.Screen name="lesson/[lessonId]" />
      <Stack.Screen name="result" />
    </Stack>
  );
}