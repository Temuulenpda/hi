import {
  FlatList,
  Image,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";
import React, { useState } from "react";
import { CATEGORIES, GAMES } from "../data/gamedata";

const CategoryScreen = ({ navigation }) => {
  const [selectedCategory, setSelectedCategory] = useState(null);

  const filteredGames = selectedCategory
    ? GAMES.filter((game) => game.categoryIds.includes(selectedCategory))
    : [];

  const handleGamePress = (game) => {
    navigation.navigate("GameDetail", { game });
  };

  const handleCategoryPress = (category) => {
    setSelectedCategory(category.id);
  };

  const handleBack = () => {
    setSelectedCategory(null);
  };

  const renderCategoryItem = ({ item }) => (
    <Pressable
      style={styles.categoryCard}
      onPress={() => handleCategoryPress(item)}
    >
      <Image source={{ uri: item.imageUrl }} style={styles.categoryImage} />
      <View style={styles.categoryOverlay}>
        <Text style={styles.categoryTitle}>{item.title}</Text>
      </View>
    </Pressable>
  );

  const renderGameItem = ({ item }) => (
    <Pressable style={styles.gameCard} onPress={() => handleGamePress(item)}>
      <Image source={{ uri: item.imageUrl }} style={styles.gameImage} />
      <View style={styles.gameInfo}>
        <Text style={styles.gameTitle} numberOfLines={2}>
          {item.title}
        </Text>
        <Text style={styles.gamePrice}>${item.price}</Text>
      </View>
    </Pressable>
  );

  // Show categories view
  if (!selectedCategory) {
    return (
      <View style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Categories</Text>
        </View>
        <FlatList
          key="categories"
          data={CATEGORIES}
          renderItem={renderCategoryItem}
          keyExtractor={(item) => item.id}
          numColumns={1}
          scrollEnabled={true}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.categoriesListContent}
        />
      </View>
    );
  }

  // Show games view for selected category
  const selectedCategoryName = CATEGORIES.find(
    (c) => c.id === selectedCategory
  )?.title;

  return (
    <View style={styles.container}>
      <View style={styles.gamesHeader}>
        <Pressable style={styles.backButton} onPress={handleBack}>
          <Text style={styles.backButtonText}>← Back</Text>
        </Pressable>
        <Text style={styles.gamesHeaderTitle}>{selectedCategoryName}</Text>
        <View style={{ width: 60 }} />
      </View>

      <FlatList
        key="games"
        data={filteredGames}
        renderItem={renderGameItem}
        keyExtractor={(item) => item.id}
        numColumns={1}
        scrollEnabled={true}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.gamesListContent}
      />
    </View>
  );
};

export default CategoryScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#32383fff",
  },
  header: {
    paddingVertical: 16,
    paddingHorizontal: 16,
    borderBottomWidth: 1,
    borderBottomColor: "#2a475e",
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: "bold",
    color: "#ffffff",
  },
  categoriesListContent: {
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  categoryCard: {
    height: 120,
    borderRadius: 8,
    overflow: "hidden",
    marginVertical: 8,
  },
  categoryImage: {
    width: "100%",
    height: "100%",
  },
  categoryOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  categoryTitle: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#ffffff",
    textAlign: "center",
    paddingHorizontal: 16,
  },
  gamesHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: 16,
    paddingHorizontal: 12,
    borderBottomWidth: 1,
    borderBottomColor: "#2a475e",
  },
  backButton: {
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  backButtonText: {
    color: "#1f7ed8",
    fontWeight: "600",
    fontSize: 14,
  },
  gamesHeaderTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#ffffff",
    flex: 1,
    textAlign: "center",
  },
  gamesListContent: {
    paddingHorizontal: 8,
    paddingVertical: 12,
  },
  gameCard: {
    backgroundColor: "#292e35ff",
    borderRadius: 8,
    overflow: "hidden",
    marginHorizontal: 4,
    marginVertical: 8,
    flexDirection: "row",
    height: 100,
  },
  gameImage: {
    width: 100,
    height: 100,
  },
  gameInfo: {
    padding: 10,
    flex: 1,
    justifyContent: "space-between",
  },
  gameTitle: {
    fontSize: 14,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 6,
  },
  gamePrice: {
    fontSize: 16,
    fontWeight: "700",
    color: "#4ade80",
  },
});
