import {
  Image,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
  Alert,
} from "react-native";
import React, { useState } from "react";

const GameDetailScreen = ({ route, navigation }) => {
  const game = route?.params?.game;
  const [addedToCart, setAddedToCart] = useState(false);

  // fix: validate game prop
  if (!game) {
    return (
      <View style={styles.container}>
        <Pressable
          style={styles.backButton}
          onPress={() => navigation.goBack()}
        >
          <Text style={styles.backButtonText}>← Back to Store</Text>
        </Pressable>
        <Text style={styles.errorText}>Game not found</Text>
      </View>
    );
  }

  const handleAddToCart = () => {
    setAddedToCart(!addedToCart);
    Alert.alert(
      "Success",
      `${game.title} ${addedToCart ? "removed from" : "added to"} cart!`
    );
  };

  return (
    <ScrollView style={styles.container}>
      <Pressable style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backButtonText}>← Back to Store</Text>
      </Pressable>

      <View style={styles.gameDetailCard}>
        <Image source={{ uri: game.imageUrl }} style={styles.gameDetailImage} />

        <View style={styles.gameDetailContent}>
          <Text style={styles.gameDetailTitle}>{game.title}</Text>

          <View style={styles.gameDetailMeta}>
            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Developer:</Text>
              <Text style={styles.metaValue}>{game.developer}</Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Publisher:</Text>
              <Text style={styles.metaValue}>{game.publisher}</Text>
            </View>
            <View style={styles.metaRow}>
              <Text style={styles.metaLabel}>Release Date:</Text>
              <Text style={styles.metaValue}>{game.releaseDate}</Text>
            </View>
          </View>

          <Text style={styles.gameDescription}>{game.description}</Text>

          <View style={styles.purchaseSection}>
            <View style={styles.gamePriceSection}>
              {game.discount > 0 && (
                <Text style={styles.gameDiscount}>-{game.discount}%</Text>
              )}
              <Text style={styles.gamePrice}>${game.price}</Text>
            </View>
            <Pressable
              style={[
                styles.purchaseButton,
                addedToCart && styles.purchaseButtonAdded,
              ]}
              onPress={handleAddToCart}
            >
              <Text style={styles.purchaseButtonText}>
                {addedToCart ? "✓ Added to Cart" : "Add to Cart"}
              </Text>
            </Pressable>
          </View>
        </View>
      </View>
    </ScrollView>
  );
};

export default GameDetailScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#2a3138ff",
  },
  backButton: {
    padding: 16,
    paddingBottom: 8,
  },
  backButtonText: {
    color: "#1f7ed8",
    fontSize: 14,
    fontWeight: "500",
  },
  gameDetailCard: {
    backgroundColor: "#16202d",
    margin: 16,
    borderRadius: 8,
    overflow: "hidden",
  },
  gameDetailImage: {
    width: "100%",
    height: 250,
    backgroundColor: "#0f1419",
  },
  gameDetailContent: {
    padding: 20,
  },
  gameDetailTitle: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#ffffff",
    marginBottom: 16,
  },
  gameDetailMeta: {
    marginBottom: 16,
    backgroundColor: "#1b2838",
    borderRadius: 4,
    padding: 12,
  },
  metaRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    paddingVertical: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#2a475e",
  },
  metaLabel: {
    color: "#8f98a0",
    fontSize: 14,
  },
  metaValue: {
    color: "#ffffff",
    fontSize: 14,
    fontWeight: "500",
  },
  gameDescription: {
    color: "#8f98a0",
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 20,
  },
  purchaseSection: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
    backgroundColor: "#1b2838",
    padding: 12,
    borderRadius: 4,
  },
  gamePriceSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  gameDiscount: {
    backgroundColor: "#2d5016",
    color: "#4ade80",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 4,
    fontWeight: "bold",
    fontSize: 12,
  },
  gamePrice: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#4ade80",
  },
  purchaseButton: {
    backgroundColor: "#1f7ed8",
    paddingHorizontal: 24,
    paddingVertical: 10,
    borderRadius: 4,
  },
  purchaseButtonAdded: {
    backgroundColor: "#2d5016",
  },
  purchaseButtonText: {
    color: "#ffffff",
    fontWeight: "600",
    fontSize: 14,
  },
  errorText: {
    color: "#ffffff",
    textAlign: "center",
    marginTop: 40,
    fontSize: 16,
  },
});
