import {Tabs} from "expo-router";
import {Ionicons} from "@expo/vector-icons";
export default function Layout() {
  return (
    <Tabs screenOptions={{ tabBarActiveTintColor: "#007AFF" }}>
      <Tabs.Screen
        name="index"
        options={{
          title: "หน้าแรก",
          tabBarIcon: ({ color }) => (
            <Ionicons name="home" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          title: "เกี่ยวกับ",
          tabBarIcon: ({ color }) => (
            <Ionicons name ="card-outline" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="detail"
        options={{
          title: "รายละเอียด",
          tabBarIcon: ({ color }) => (
            <Ionicons name="document-text-outline" size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="person"
        options={{
          title: "บุคลากร",
          tabBarIcon: ({ color }) => (
            <Ionicons name ="accessibility-outline" size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}