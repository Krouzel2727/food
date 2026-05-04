import React from 'react';
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

import { Colors } from '../constants/Colors';

interface Props {
  totalPrice: number;
  onOrder: () => void;
  disabled: boolean;
}

export const Cart = ({ totalPrice, onOrder, disabled }: Props) => {
    const usedColorScheme = useColorScheme()!
    const theme = Colors[usedColorScheme ?? Colors.light];

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={[styles.button, {
            backgroundColor: 
            theme.navBackground, 
            opacity: disabled ? 0.5 : 1 
        }]}
        onPress={onOrder}
        disabled={disabled}
      >
        <Text style={[styles.text, { color: theme.title }]}>Objednat</Text>
        <View style={[styles.priceTag, { backgroundColor: Colors.primary }]}>
          <Text style={styles.priceText}>{totalPrice} Kč</Text>
        </View>
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  button: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 12,
    paddingHorizontal: 20,
    borderRadius: 16,
  },
  text: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  priceTag: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
  },
  priceText: {
    fontWeight: 'bold',
    fontSize: 16,
    color: '#ffffff',
  }
});