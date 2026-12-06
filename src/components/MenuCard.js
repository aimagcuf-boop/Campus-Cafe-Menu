import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  Button,
  Pressable
} from 'react-native';

export default function MenuCard({
  name,
  price,
  details,
  onPress
}) {
  return (
    <Pressable onPress={onPress}>
      <View style={styles.card}>

        <Text style={styles.name}>
          {name}
        </Text>

        <Text style={styles.price}>
          Rs. {price}
        </Text>

        <Text style={styles.details}>
          {details || 'No details yet'}
        </Text>

        <Text style={styles.tap}>
          Tap to add to order
        </Text>

      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({

  card: {
    borderWidth: 1,
    borderColor: '#D6C6B3',
    padding: 15,
    marginVertical: 7,
    borderRadius: 10,
    backgroundColor: '#FFF9F1'
  },

  name: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#392A25'
  },

  price: {
    fontSize: 16,
    marginTop: 5,
    color: '#A65A32'
  },

  details: {
    fontSize: 14,
    marginTop: 5,
    color: '#666666'
  },

  tap: {
    fontSize: 12,
    marginTop: 8,
    color: '#8B4B30'
  }

});