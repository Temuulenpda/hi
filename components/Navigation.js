import { Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";

const Navigation = ({ activeScreen, setActiveScreen }) => {
  const tabs = ["Store", "Library", "Community", "Profile"];

  return (
    <View style={styles.navigation}>
      {tabs.map((tab) => (
        <Pressable
          key={tab}
          style={[
            styles.navButton,
            activeScreen === tab && styles.navButtonActive,
          ]}
          onPress={() => setActiveScreen(tab)}
        >
          <Text
            style={[
              styles.navText,
              activeScreen === tab && styles.navTextActive,
            ]}
          >
            {tab}
          </Text>
        </Pressable>
      ))}
    </View>
  );
};

export default Navigation;

const styles = StyleSheet.create({
  navigation: {
    flexDirection: "row",
    backgroundColor: "#171a21",
    borderTopWidth: 1,
    borderTopColor: "#2a475e",
    paddingVertical: 8,
  },
  navButton: {
    flex: 1,
    alignItems: "center",
    paddingVertical: 8,
  },
  navButtonActive: {
    borderTopWidth: 2,
    borderTopColor: "#a4d007",
  },
  navText: {
    fontSize: 12,
    color: "#8f98a0",
    fontWeight: "500",
  },
  navTextActive: {
    color: "#a4d007",
  },
});
