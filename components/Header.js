
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function Header() {
  return (
    <View style={styles.container}>
      <View style={styles.logo}>
        <Ionicons name="film" size={25} color="#A78BFA" />
      </View>

      <View>
        <Text style={styles.title}>CineVibe</Text>
        <Text style={styles.subtitle}>GOOD MOVIES. GREAT MOODS.</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  logo: {
    width: 47,
    height: 47,
    borderRadius: 14,
    backgroundColor: '#252038',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
  },
  subtitle: {
    color: '#A78BFA',
    fontSize: 9,
    letterSpacing: 1.3,
    marginTop: 3,
  },
});
