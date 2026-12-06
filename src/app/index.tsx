import { useState } from 'react';

import {
  FlatList,
  Pressable,
  StyleSheet,
  Text,
  View
} from 'react-native';

import MenuCard from '../components/MenuCard';

// Five food items
type MenuItem = {
  id: string;
  name: string;
  price: number;
  details?: string;
};
const MENU_ITEMS: MenuItem[] = [
  {
    id: '1',
    name: 'Zinger Burger',
    price: 350,
    details: 'Crispy chicken burger'
  },
  {
    id: '2',
    name: 'Chicken Sandwich',
    price: 220,
    details: 'Fresh chicken sandwich'
  },
  {
    id: '3',
    name: 'French Fries',
    price: 150
  },
  {
    id: '4',
    name: 'Chicken Roll',
    price: 180,
    details: 'Spicy chicken roll'
  },
  {
    id: '5',
    name: 'Cold Coffee',
    price: 200
  }
];

export default function HomeScreen() {

  const [menuItems, setMenuItems] = useState<MenuItem[]>(MENU_ITEMS);

const [itemCount, setItemCount] = useState(0);

const [total, setTotal] = useState(0);

  // Add selected food to order
  const handleAddToOrder = (item: MenuItem) => {
  setItemCount(previous => previous + 1);
  setTotal(previous => previous + item.price);
};

const handleClear = () => {
  setItemCount(0);
  setTotal(0);
};

  return (
    <View style={styles.container}>

      <FlatList

        data={menuItems}

        keyExtractor={(item) => item.id}

        // Show cafe name and item count
        ListHeaderComponent={
          <View>
            <Text style={styles.title}>
              CRAVORA
            </Text>

            <Text style={styles.tagline}>
              FEED YOUR CRAVINGS.
            </Text>

            <Text style={styles.heading}>
              Our Food Menu
            </Text>

            <Text style={styles.count}>
              {menuItems.length} items on the menu
            </Text>
          </View>
        }

        // Show food cards
        renderItem={({ item }: { item: MenuItem }) => (
          <MenuCard
            name={item.name}
            price={item.price}
            details={item.details}
            onPress={() => handleAddToOrder(item)}
          />
        )}

        // Show message when menu is empty
        ListEmptyComponent={
          <Text style={styles.empty}>
            No items found
          </Text>
        }

        // Show order total below the list
        ListFooterComponent={
          <View style={styles.order}>

            <Text style={styles.orderTitle}>
              Your Order
            </Text>

            <Text style={styles.summary}>
              Items: {itemCount}
            </Text>

            <Text style={styles.summary}>
              Total: Rs. {total}
            </Text>

            <Pressable
              style={styles.button}
              onPress={handleClear}
            >
              <Text style={styles.buttonText}>
                Clear Order
              </Text>
            </Pressable>

          </View>
        }

        contentContainerStyle={styles.listContent}

      />

    </View>
  );
}

// App styling
const styles = StyleSheet.create({

  container: {
    flex: 1,
    backgroundColor: '#F8F0E7',
    padding: 15
  },

  listContent: {
    flexGrow: 1,
    paddingBottom: 20
  },

  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#392A25',
    textAlign: 'center',
    marginTop: 20
  },

  tagline: {
    fontSize: 13,
    textAlign: 'center',
    color: '#A65A32',
    marginBottom: 25
  },

  heading: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#392A25'
  },

  count: {
    fontSize: 15,
    marginTop: 8,
    marginBottom: 10,
    color: '#666666'
  },

  empty: {
    fontSize: 18,
    textAlign: 'center',
    margin: 30,
    color: '#A65A32'
  },

  order: {
    marginTop: 20,
    padding: 15,
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D6C6B3'
  },

  orderTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#392A25',
    marginBottom: 10
  },

  summary: {
    fontSize: 17,
    marginVertical: 5,
    color: '#444444'
  },

  button: {
    backgroundColor: '#8B4B30',
    padding: 13,
    borderRadius: 8,
    marginTop: 12
  },

  buttonText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontWeight: 'bold',
    fontSize: 16
  }

});