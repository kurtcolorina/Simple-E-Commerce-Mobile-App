import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  FlatList,
  Image,
  TouchableOpacity,
  SafeAreaView,
  Alert,
  ScrollView,
} from "react-native";
import AsyncStorage from "@react-native-async-storage/async-storage";

const PRODUCTS = [
  {
    id: "1",
    name: "Wireless Headphones",
    price: 99.99,
    image:
      "https://images.unsplash.com/photo-1613040809024-b4ef7ba99bc3?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "2",
    name: "Smart Watch",
    price: 149.99,
    image:
      "https://images.unsplash.com/photo-1624096104992-9b4fa3a279dd?q=80&w=702&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "3",
    name: "Mouse",
    price: 59.99,
    image:
      "https://images.unsplash.com/photo-1645162541857-d03d39d46d17?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: "4",
    name: "Bluetooth Speaker",
    price: 79.99,
    image:
      "https://images.unsplash.com/photo-1586078875290-c22eb791ad5d?q=80&w=1170&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

export default function App() {
  const [cart, setCart] = useState<any[]>([]);

  // LOAD SAVED CART
  useEffect(() => {
    loadCart();
  }, []);

  // SAVE CART EVERY UPDATE
  useEffect(() => {
    saveCart();
  }, [cart]);

  const loadCart = async () => {
    try {
      const savedCart = await AsyncStorage.getItem("cart");

      if (savedCart) {
        setCart(JSON.parse(savedCart));
      }
    } catch (error) {
      console.log("Error loading cart", error);
    }
  };

  const saveCart = async () => {
    try {
      await AsyncStorage.setItem("cart", JSON.stringify(cart));
    } catch (error) {
      console.log("Error saving cart", error);
    }
  };

  // ADD TO CART
  const addToCart = (product: any) => {
    const existingItem = cart.find((item) => item.id === product.id);

    if (existingItem) {
      const updatedCart = cart.map((item) =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      );

      setCart(updatedCart);
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }

    Alert.alert("Added to Cart", `${product.name} added successfully`);
  };

  // REMOVE OR DECREASE
  const removeItem = (productId: string) => {
    const existingItem = cart.find((item) => item.id === productId);

    if (!existingItem) return;

    if (existingItem.quantity === 1) {
      const updatedCart = cart.filter((item) => item.id !== productId);
      setCart(updatedCart);
    } else {
      const updatedCart = cart.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );

      setCart(updatedCart);
    }
  };

  // TOTAL ITEMS
  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  // GRAND TOTAL
  const grandTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  // PRODUCT CARD
  const renderProduct = ({ item }: any) => (
    <View style={styles.card}>
      <Image source={{ uri: item.image }} style={styles.image} />

      <Text style={styles.productName}>{item.name}</Text>

      <Text style={styles.price}>${item.price.toFixed(2)}</Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() => addToCart(item)}
      >
        <Text style={styles.buttonText}>Add to Cart</Text>
      </TouchableOpacity>
    </View>
  );

  // CART ITEM
  const renderCartItem = ({ item }: any) => (
    <View style={styles.cartItem}>
      <View>
        <Text style={styles.cartName}>{item.name}</Text>

        <Text style={styles.cartDetails}>
          Qty: {item.quantity}
        </Text>

        <Text style={styles.cartDetails}>
          Subtotal: $
          {(item.price * item.quantity).toFixed(2)}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.removeButton}
        onPress={() => removeItem(item.id)}
      >
        <Text style={styles.removeText}>Remove</Text>
      </TouchableOpacity>
    </View>
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false}>
        <Text style={styles.header}>Colorina Shop</Text>

        <Text style={styles.sectionTitle}>Products</Text>

        <FlatList
          data={PRODUCTS}
          renderItem={renderProduct}
          keyExtractor={(item) => item.id}
          numColumns={2}
          scrollEnabled={false}
          columnWrapperStyle={{
            justifyContent: "space-between",
          }}
        />

        <Text style={styles.sectionTitle}>🛒 Cart</Text>

        {cart.length === 0 ? (
          <Text style={styles.emptyCart}>
            Your cart is empty
          </Text>
        ) : (
          <FlatList
            data={cart}
            renderItem={renderCartItem}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        )}

        <View style={styles.summary}>
          <Text style={styles.summaryText}>
            Total Items: {totalItems}
          </Text>

          <Text style={styles.summaryText}>
            Grand Total: ${grandTotal.toFixed(2)}
          </Text>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    padding: 15,
  },

  header: {
    fontSize: 30,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
    color: "#222",
  },

  sectionTitle: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 15,
    marginTop: 10,
    color: "#333",
  },

  card: {
    backgroundColor: "#fff",
    width: "48%",
    borderRadius: 15,
    padding: 10,
    marginBottom: 15,
    alignItems: "center",
    elevation: 4,
  },

  image: {
    width: 120,
    height: 120,
    borderRadius: 10,
    marginBottom: 10,
  },

  productName: {
    fontSize: 16,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 5,
  },

  price: {
    fontSize: 15,
    color: "green",
    marginBottom: 10,
  },

  button: {
    backgroundColor: "#007bff",
    paddingVertical: 10,
    paddingHorizontal: 15,
    borderRadius: 8,
    width: "100%",
  },

  buttonText: {
    color: "#fff",
    textAlign: "center",
    fontWeight: "bold",
  },

  cartItem: {
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },

  cartName: {
    fontSize: 17,
    fontWeight: "bold",
  },

  cartDetails: {
    fontSize: 14,
    color: "#555",
    marginTop: 3,
  },

  removeButton: {
    backgroundColor: "red",
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },

  removeText: {
    color: "#fff",
    fontWeight: "bold",
  },

  summary: {
    marginTop: 20,
    backgroundColor: "#fff",
    padding: 15,
    borderRadius: 12,
    marginBottom: 30,
  },

  summaryText: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 5,
  },

  emptyCart: {
    textAlign: "center",
    color: "#777",
    marginBottom: 15,
    fontSize: 16,
  },
});