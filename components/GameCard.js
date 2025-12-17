import { Image, Pressable, StyleSheet, Text, View } from "react-native";
import React from "react";

const GameCard = ({ game, onPress, variant = "featured" }) => {
  if (variant === "featured") {
    return (
      <Pressable style={styles.featuredCard} onPress={() => onPress(game)}>
        <Image source={{ uri: game.imageUrl }} style={styles.featuredImage} />
        <View style={styles.featuredInfo}>
          <Text style={styles.featuredTitle}>{game.title}</Text>
          <View style={styles.priceRow}>
            {game.discount > 0 && (
              <Text style={styles.discount}>-{game.discount}%</Text>
            )}
            <Text style={styles.price}>${game.price}</Text>
          </View>
        </View>
      </Pressable>
    );
  }

  if (variant === "topSeller") {
    return (
      <Pressable style={styles.topSellerCard} onPress={() => onPress(game)}>
        <Image source={{ uri: game.imageUrl }} style={styles.topSellerImage} />
        <View style={styles.topSellerInfo}>
          <Text style={styles.topSellerTitle}>{game.title}</Text>
          <Text style={styles.topSellerPrice}>${game.price}</Text>
        </View>
      </Pressable>
    );
  }

  if (variant === "library") {
    return (
      <Pressable style={styles.libraryCard} onPress={() => onPress(game)}>
        <Image source={{ uri: game.imageUrl }} style={styles.libraryImage} />
        <View style={styles.libraryInfo}>
          <Text style={styles.libraryTitle}>{game.title}</Text>
          <Text style={styles.libraryHours}>
            {Math.floor(Math.random() * 200)} hrs on record
          </Text>
        </View>
        <Pressable style={styles.playButton}>
          <Text style={styles.playButtonText}>PLAY</Text>
        </Pressable>
      </Pressable>
    );
  }

  return null;
};

export default GameCard;

const styles = StyleSheet.create({
  // Featured Card Styles
  featuredCard: {
    width: 300,
    backgroundColor: "#16202d",
    borderRadius: 8,
    overflow: "hidden",
    marginRight: 16,
  },
  featuredImage: {
    width: "100%",
    height: 150,
  },
  featuredInfo: {
    padding: 12,
  },
  featuredTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 8,
  },
  priceRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  discount: {
    backgroundColor: "#4c6b22",
    color: "#a4d007",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontSize: 14,
    fontWeight: "bold",
  },
  price: {
    fontSize: 16,
    color: "#a4d007",
    fontWeight: "bold",
  },

  // Top Seller Card Styles
  topSellerCard: {
    flex: 1,
    maxWidth: "48%",
    backgroundColor: "#16202d",
    borderRadius: 8,
    overflow: "hidden",
    marginBottom: 12,
  },
  topSellerImage: {
    width: "100%",
    height: 100,
  },
  topSellerInfo: {
    padding: 8,
  },
  topSellerTitle: {
    fontSize: 14,
    color: "#ffffff",
    marginBottom: 4,
  },
  topSellerPrice: {
    fontSize: 14,
    color: "#a4d007",
    fontWeight: "bold",
  },

  // Library Card Styles
  libraryCard: {
    flexDirection: "row",
    alignItems: "center",
    padding: 12,
    backgroundColor: "#16202d",
    marginHorizontal: 16,
    marginVertical: 6,
    borderRadius: 8,
  },
  libraryImage: {
    width: 60,
    height: 60,
    borderRadius: 4,
  },
  libraryInfo: {
    flex: 1,
    marginLeft: 12,
  },
  libraryTitle: {
    fontSize: 16,
    fontWeight: "600",
    color: "#ffffff",
    marginBottom: 4,
  },
  libraryHours: {
    fontSize: 14,
    color: "#8f98a0",
  },
  playButton: {
    backgroundColor: "#5c7e10",
    paddingHorizontal: 20,
    paddingVertical: 8,
    borderRadius: 4,
  },
  playButtonText: {
    color: "#a4d007",
    fontWeight: "bold",
    fontSize: 14,
  },
});
