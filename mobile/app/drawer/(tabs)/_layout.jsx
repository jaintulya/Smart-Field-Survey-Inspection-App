import { Tabs } from "expo-router";
import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

export default function TabLayout() {
  return (
    <View style={{ flex: 1 }}>
      <Tabs
        screenOptions={{
          headerShown: false,
          tabBarStyle: {
            position: "absolute",
            bottom: 28,
            marginHorizontal: 40,
            height: 64,
            borderRadius: 24,
            borderTopWidth: 1,
            borderTopColor: "rgba(255, 255, 255, 0.10)",
            overflow: "hidden",
            backgroundColor: "#2F3B45",
            borderWidth: 1,
            borderColor: "rgba(255, 255, 255, 0.06)",
            shadowColor: "#2F3B45",
            shadowOffset: { width: 0, height: 4 },
            shadowOpacity: 0.2,
            shadowRadius: 12,
            elevation: 6,
          },
          tabBarActiveTintColor: "#FFF",
          tabBarInactiveTintColor: "#9CA3AF",
          tabBarLabelStyle: {
            fontSize: 10,
            fontWeight: "700",
            letterSpacing: 0.3,
            marginTop: 4,
            paddingBottom: 2,
          },
          tabBarItemStyle: {
            paddingTop: 6,
          },
        }}
      >
        <Tabs.Screen
          name="index"
          options={{
            title: "Dashboard",
            tabBarIcon: ({ color, focused }) => (
              <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
                <View style={[styles.iconBg, focused && styles.iconBgActive]}>
                  <Ionicons
                    name={focused ? "grid" : "grid-outline"}
                    size={20}
                    color={color}
                  />
                </View>
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="new-survey"
          options={{
            title: "New Survey",
            tabBarIcon: ({ color, focused }) => (
              <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
                <View style={[styles.iconBg, focused && styles.iconBgActive]}>
                  <Ionicons
                    name={focused ? "clipboard" : "clipboard-outline"}
                    size={20}
                    color={color}
                  />
                </View>
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="history"
          options={{
            title: "History",
            tabBarIcon: ({ color, focused }) => (
              <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
                <View style={[styles.iconBg, focused && styles.iconBgActive]}>
                  <Ionicons
                    name={focused ? "time" : "time-outline"}
                    size={20}
                    color={color}
                  />
                </View>
              </View>
            ),
          }}
        />
        <Tabs.Screen
          name="profile"
          options={{
            title: "Profile",
            tabBarIcon: ({ color, focused }) => (
              <View style={[styles.iconWrap, focused && styles.iconWrapActive]}>
                <View style={[styles.iconBg, focused && styles.iconBgActive]}>
                  <Ionicons
                    name={focused ? "person" : "person-outline"}
                    size={20}
                    color={color}
                  />
                </View>
              </View>
            ),
          }}
        />
      </Tabs>
    </View>
  );
}

const styles = StyleSheet.create({
  iconWrap: {
    alignItems: "center",
    justifyContent: "center",
    width: 36,
    height: 28,
  },
  iconWrapActive: {},
  iconBg: {
    width: 28,
    height: 28,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },
  iconBgActive: {
    backgroundColor: "rgba(255, 255, 255, 0.15)",
  },
});
