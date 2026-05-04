import React from 'react';
import { Image, StyleSheet, Text, TouchableOpacity, useColorScheme, useWindowDimensions, View } from 'react-native';

import { Colors } from '../constants/Colors';

import { Product } from '../types/mainTypes';

interface Props {
  product: Product;
  count: number;
  onAdd: () => void;
  onRemove: () => void;
  disabled?: boolean;
}

export const ProductCard = ({ product, count, onAdd, onRemove, disabled }: Props) => {
  const usedColorScheme = useColorScheme()!
  const theme = Colors[usedColorScheme ?? Colors.light];
  
  const { width } = useWindowDimensions();
  const isTablet = width >= 600;
  const isSelected = count > 0;

  return (
    <View style={[
      styles.card, 
      { 
        backgroundColor: theme.uiBackground, 
        borderColor: isSelected ? theme.title : 'transparent', 
        borderWidth: isSelected ? 2 : 0,
        opacity: disabled ? 0.5 : 1,
        maxWidth: isTablet ? '31%' : '47%'
      }
    ]}>
      {product.imageUrl ? (
        <Image source={{ uri: product.imageUrl }} style={styles.image} resizeMode="contain" />
      ) : (
        <View style={styles.imagePlaceholder} />
      )}
      <Text style={[styles.name, { color: theme.title }]} numberOfLines={2}>
        {product.name}
      </Text>
      <Text style={[styles.price, { color: Colors.primary }]}>
        {product.price} Kč
      </Text>

      {count === 0 ? (
        <TouchableOpacity 
          style={[styles.addButton, { backgroundColor: theme.background }]} 
          onPress={onAdd}
          disabled={disabled}
        >
          <Text style={[styles.addButtonText, { color: theme.text }]}>Přidat</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.controls}>
          <TouchableOpacity style={[styles.circleButton, { backgroundColor: theme.background }]} onPress={onRemove}>
            <Text style={[styles.controlText, { color: theme.title }]}>-</Text>
          </TouchableOpacity>
          <Text style={[styles.countText, { color: theme.title }]}>{count}</Text>
          <TouchableOpacity style={[styles.circleButton, { backgroundColor: theme.title }]} onPress={onAdd}>
            <Text style={[styles.controlText, { color: theme.background }]}>+</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    flex: 1,
    margin: 6,
    padding: 12,
    borderRadius: 16,
    alignItems: 'center',
    minWidth: 140,
  },
  image: {
    width: 60,
    height: 100,
    marginBottom: 10,
  },
  imagePlaceholder: {
    width: 60,
    height: 100,
    backgroundColor: '#e0dfe8',
    marginBottom: 10,
    borderRadius: 8,
  },
  name: {
    fontWeight: 'bold',
    marginBottom: 4,
    textAlign: 'center',
    fontSize: 14,
    minHeight: 34,
  },
  price: {
    fontWeight: 'bold',
    marginBottom: 12,
    fontSize: 16,
  },
  addButton: {
    paddingVertical: 8,
    paddingHorizontal: 24,
    borderRadius: 12,
    width: '100%',
    alignItems: 'center',
  },
  addButtonText: {
    fontWeight: 'bold',
  },
  controls: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    width: '100%',
    paddingHorizontal: 4,
  },
  circleButton: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  controlText: {
    fontWeight: 'bold',
    fontSize: 18,
    lineHeight: 20,
  },
  countText: {
    fontWeight: 'bold',
    fontSize: 16,
  }
});