import React from "react";
import { Tabs } from "expo-router";
import { View, Text, StyleSheet } from "react-native";

function TabIcon({ icon, label, focused }: { icon: string; label: string; focused: boolean }) {
  return (
    <View style={styles.tabItem}>
      <Text style={[styles.icon, focused && styles.iconFocused]}>{icon}</Text>
      <Text style={[styles.label, focused && styles.labelFocused]}>{label}</Text>
    </View>
  );
}

function DuolingoHeader() {
  const user = global.userData || { xp: 245, hearts: 5 };
  const level = Math.floor(user.xp / 100) + 1;
  
  return (
    <View style={styles.header}>
      <View style={styles.levelContainer}>
        <View style={styles.levelBadge}>
          <Text style={styles.levelText}>{level}</Text>
        </View>
      </View>
      <View style={styles.heartsContainer}>
        <Text style={styles.heart}>❤️</Text>
        <Text style={styles.heartCount}>{user.hearts}</Text>
      </View>
    </View>
  );
}

export default function TabLayout() {
  return (
    <View style={styles.container}>
      <DuolingoHeader />
      
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: styles.tabBar,
          tabBarShowLabel: false,
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            tabBarIcon: ({ focused }) => <TabIcon icon="🏠" label="Home" focused={focused} />,
          }}
        />
        <Tabs.Screen
          name="practice"
          options={{
            tabBarIcon: ({ focused }) => <TabIcon icon="⚡" label="Practice" focused={focused} />,
          }}
        />
        <Tabs.Screen
          name="vocab"
          options={{
            tabBarIcon: ({ focused }) => <TabIcon icon="📚" label="Vocab" focused={focused} />,
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            tabBarIcon: ({ focused }) => <TabIcon icon="👤" label="Profile" focused={focused} />,
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: 20,
    paddingTop: 50,
    paddingBottom: 16,
    backgroundColor: "#fff",
  },
  levelContainer: {
    alignItems: "flex-start",
  },
  levelBadge: {
    backgroundColor: "#58cc02",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  levelText: {
    color: "#fff",
    fontWeight: "bold",
    fontSize: 16,
  },
  heartsContainer: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffdfe0",
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  heart: {
    fontSize: 18,
    marginRight: 6,
  },
  heartCount: {
    color: "#ff4b4b",
    fontWeight: "bold",
    fontSize: 18,
  },
  tabBar: {
    height: 70,
    paddingBottom: 8,
    paddingTop: 8,
    backgroundColor: "#fff",
    borderTopWidth: 1,
    borderTopColor: "#e5e5e5",
  },
  tabItem: {
    alignItems: "center",
    justifyContent: "center",
  },
  icon: {
    fontSize: 24,
    marginBottom: 2,
  },
  iconFocused: {
    transform: [{ scale: 1.1 }],
  },
  label: {
    fontSize: 10,
    color: "#777",
  },
  labelFocused: {
    color: "#58cc02",
    fontWeight: "bold",
  },
});