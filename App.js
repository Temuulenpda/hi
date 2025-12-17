import React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";

import CategoryScreen from "./screens/CategoryScreen";
import GameDetailScreen from "./screens/GameDetailScreen";

const Stack = createNativeStackNavigator();

function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: "#31373fff",
          },
          headerTintColor: "#fff",
          headerTitleStyle: {
            fontWeight: "bold",
            color: "#fff",
          },
        }}
      >
        <Stack.Screen
          name="Categories"
          component={CategoryScreen}
          options={{
            title: "GAME CATEGORIES",
            headerShown: true,
          }}
        />
        <Stack.Screen
          name="GameDetail"
          component={GameDetailScreen}
          options={({ route }) => ({
            title: route.params.game.title,
            headerBackTitle: "Back",
          })}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default App;
