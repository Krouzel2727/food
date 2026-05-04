import React from 'react';
import { StyleSheet, Text, TouchableOpacity, useColorScheme, View } from 'react-native';

import { Colors } from '../constants/Colors';

import { User } from '../types/mainTypes';

interface Props {
  user: User;
  isSelected: boolean;
  onPress: () => void;
}

export const UserCard = ({ user, isSelected, onPress }: Props) => {
  const usedColorScheme = useColorScheme()!
  const theme = Colors[usedColorScheme ?? Colors.light];

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase();
  };

  return (
    <TouchableOpacity
      style={[
        styles.card,
        { backgroundColor: isSelected ? theme.title : theme.uiBackground }
      ]}
      onPress={onPress}
    >
      <View style={[styles.avatar, { backgroundColor: isSelected ? Colors.primary : '#fde2cc' }]}>
        <Text style={[styles.initials, { color: isSelected ? theme.background : Colors.primary }]}>
          {user.initials || getInitials(user.name)}
        </Text>
      </View>
      <View style={styles.info}>
        <Text style={[styles.name, { color: isSelected ? theme.background : theme.title }]}>
          {user.name}
        </Text>
        <Text style={[styles.balance, { color: isSelected ? theme.background : theme.text }]}>
          {user.balance} Kč
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 12,
    borderRadius: 24,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#e0dfe8',
  },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  initials: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  info: {
    flex: 1,
  },
  name: {
    fontWeight: 'bold',
    fontSize: 16,
  },
  balance: {
    fontSize: 14,
  }
});