import "../global.css";
import { Stack } from "expo-router";

export default function RootLayout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: "#fff8f5" },
        headerTintColor: "#1E1B18",
        headerShadowVisible: false,
        headerTitleStyle: { fontWeight: "bold", fontSize: 20 },
        contentStyle: { backgroundColor: "#fff8f5" },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Dinnerly" }} />
      <Stack.Screen
        name="search/[ingredient]"
        options={{ title: "Collection" }}
      />
      <Stack.Screen
        name="recipe/[id]"
        options={{
          title: "",
          headerTransparent: true,
          headerTintColor: "#1E1B18",
          presentation: "modal",
        }}
      />
    </Stack>
  );
}
