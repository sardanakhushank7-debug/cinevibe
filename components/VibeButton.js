
import React from 'react';
import { TouchableOpacity, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function VibeButton({ mood, selected, onPress }) {
  return (
    <TouchableOpacity
      style={[styles.button, selected && styles.selected]}
      onPress={onPress}
      activeOpacity={0.8}
    >
      <Ionicons
        name={mood.icon}
        size={21}
        color={selected ? '#FFFFFF' : '#B6A2FF'}
      />

      <Text style={[styles.label, selected && styles.selectedLabel]}>
        {mood.label}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    width: '48%',
    height: 90,
    backgroundColor: '#201D2D',
    borderWidth: 1,
    borderColor: '#39334D',
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: 13,
    gap: 9,
  },
  selected: {
    backgroundColor: '#7654E8',
    borderColor: '#A78BFA',
  },
  label: {
    color: '#D6D1E3',
    fontSize: 12,
    fontWeight: '600',
  },
  selectedLabel: {
    color: '#FFFFFF',
  },
});
