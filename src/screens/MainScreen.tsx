import React, { useEffect, useState } from 'react';
import { ActivityIndicator, Alert, FlatList, Modal, StyleSheet, Text, TouchableOpacity, useColorScheme, useWindowDimensions, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { fetchProducts, fetchUsers, postOrder } from '../api/enigooAPI';

import { OrderItem, Product, User } from '../types/mainTypes';

import { Colors } from '../constants/Colors';

import { Cart } from '../components/cart';
import { ProductCard } from '../components/productCard';
import { UserCard } from '../components/userCard';



export const MainScreen = () => {

  const [users, setUsers] = useState<User[]>([]);
  const [products, setProducts] = useState<Product[]>([]);
  const [selectedUserId, setSelectedUserId] = useState<number | null>(null);
  const [cart, setCart] = useState<{ [key: number]: number }>({});
  const [isLoading, setIsLoading] = useState(true);
  const [isModalVisible, setIsModalVisible] = useState(false);

  const { width } = useWindowDimensions();
  const isTablet = width >= 600;
  const usedColorScheme = useColorScheme()!
  const theme = Colors[usedColorScheme ?? Colors.light];

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setIsLoading(true);
      const [usersData, productsData] = await Promise.all([
        fetchUsers(),
        fetchProducts()
      ]);
      setUsers(usersData);
      setProducts(productsData);
    } catch (error) {
      Alert.alert("Chyba", "Nepodařilo se načíst data.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAdd = (productId: number) => {
    setCart(prev => ({ ...prev, [productId]: (prev[productId] || 0) + 1 }));
  };

  const handleRemove = (productId: number) => {
    setCart(prev => {
      const newCart = { ...prev };
      if (newCart[productId] > 1) {
        newCart[productId] -= 1;
      } else {
        delete newCart[productId];
      }
      return newCart;
    });
  };

  const getTotalPrice = () => {
    return Object.entries(cart).reduce((total, [id, count]) => {
      const product = products.find(p => p.id === Number(id));
      return total + (product ? product.price * count : 0);
    }, 0);
  };

  const handleOrder = async () => {
    if (!selectedUserId) {
      Alert.alert("Upozornění", "Vyberte uživatele před odesláním objednávky.");
      return;
    }

    const items: OrderItem[] = Object.entries(cart).map(([id, count]) => ({
      id: Number(id),
      count
    }));

    try {
      setIsLoading(true);
      await postOrder({ userId: selectedUserId, items });
      setCart({});
      await loadData();
      Alert.alert("Úspěch", "Objednávka byla úspěšně odeslána!");
    } catch (error) {
      Alert.alert("Chyba", "Odeslání objednávky selhalo.");
    } finally {
      setIsLoading(false);
    }
  };

  const renderUserList = () => (
    <View style={isTablet ? [styles.userListContainer, { backgroundColor: theme.navBackground }] : styles.modalUserListContainer}>
      <Text style={[styles.headerText, { color: theme.title }]}>Kdo objednává?</Text>
      <FlatList
        data={users}
        keyExtractor={item => item.id.toString()}
        renderItem={({ item }) => (
          <UserCard
            user={item}
            isSelected={selectedUserId === item.id}
            onPress={() => {
              setSelectedUserId(item.id);
              if (!isTablet) setIsModalVisible(false);
            }}
          />
        )}
        showsVerticalScrollIndicator={false}
      />
    </View>
  );

  const selectedUser = users.find(u => u.id === selectedUserId);

  if (isLoading && users.length === 0) {
    return (
      <View style={[styles.center, { backgroundColor: theme.background }]}>
        <ActivityIndicator size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <SafeAreaView style={[styles.container, { backgroundColor: theme.background }]}>
      {!isTablet && (
        <TouchableOpacity
          style={[
            styles.mobileUserSelect, 
            { 
              backgroundColor: !selectedUserId ? Colors.primary : theme.navBackground,
              paddingTop: 26 
            }
          ]}
          onPress={() => setIsModalVisible(true)}
        >
          <Text style={[styles.mobileUserSelectText, { color: !selectedUserId ? '#ffffff' : theme.title }]}>
            {selectedUser ? `Vybrán: ${selectedUser.name} (${selectedUser.balance} Kč)` : "Vyberte uživatele"}
          </Text>
        </TouchableOpacity>
      )}

      <View style={[styles.mainLayout, { flexDirection: isTablet ? 'row' : 'column' }]}>
        {isTablet && renderUserList()}

        <View style={styles.productContainer}>
          <Text style={[styles.headerText, { color: theme.title }]}>Menu</Text>
          <FlatList
            data={products}
            keyExtractor={item => item.id.toString()}
            numColumns={isTablet ? 3 : 2}
            key={isTablet ? 'tablet' : 'mobile'}
            renderItem={({ item }) => (
              <ProductCard
                product={item}
                count={cart[item.id] || 0}
                onAdd={() => handleAdd(item.id)}
                onRemove={() => handleRemove(item.id)}
                disabled={!selectedUserId}
              />
            )}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.productList}
          />
          <Cart
            totalPrice={getTotalPrice()}
            onOrder={handleOrder}
            disabled={Object.keys(cart).length === 0 || !selectedUserId}
          />
        </View>
      </View>

      <Modal visible={isModalVisible} animationType="slide" presentationStyle="pageSheet">
        <SafeAreaView style={[styles.modalContainer, { backgroundColor: theme.background }]}>
          <TouchableOpacity
            style={[styles.closeButton, { backgroundColor: Colors.primary }]}
            onPress={() => setIsModalVisible(false)}
          >
            <Text style={styles.closeButtonText}>Zavřít</Text>
          </TouchableOpacity>
          {renderUserList()}
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  mainLayout: {
    flex: 1,
  },
  userListContainer: {
    width: "30%",
    padding: 16,
    height: '100%',
  },
  modalUserListContainer: {
    flex: 1,
    padding: 16,
  },
  productContainer: {
    flex: 1,
    padding: 16,
  },
  headerText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 16,
  },
  productList: {
    paddingBottom: 20,
  },
  mobileUserSelect: {
    padding: 16,
    alignItems: 'center',
  },
  mobileUserSelectText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  modalContainer: {
    flex: 1,
  },
  closeButton: {
    padding: 16,
    alignItems: 'center',
    margin: 16,
    borderRadius: 12,
  },
  closeButtonText: {
    color: '#ffffff',
    fontWeight: 'bold',
    fontSize: 16,
  }
});