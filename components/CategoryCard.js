import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";

const CategoryCard = ({ category, onPress }) => {
  return (
    <Pressable style={styles.categoryCard} onPress={() => onPress(category)}>
      <Image source={{ uri: category.imageUrl }} style={styles.categoryImage} />
      <View style={styles.categoryTitleContainer}>
        <Text style={styles.categoryTitle}>{category.title}</Text>
      </View>
    </Pressable>
  );
};

export default CategoryCard;

const styles = StyleSheet.create({
  categoryCard: {
    width: 200,
    backgroundColor: "#16202d",
    borderRadius: 8,
    overflow: "hidden",
    marginRight: 16,
  },
  categoryImage: {
    width: "100%",
    height: 100,
  },
  categoryTitleContainer: {
    padding: 12,
  },
  categoryTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
    textAlign: "center",
  },
});
