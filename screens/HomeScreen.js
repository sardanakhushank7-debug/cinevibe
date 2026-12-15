import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Keyboard,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Header from '../components/Header';
import VibeButton from '../components/VibeButton';
import { getGenresFromVibe, moods } from '../utils/vibeMapping';

export default function HomeScreen({ navigation }) {
  const [vibe, setVibe] = useState('');
  const [selectedMood, setSelectedMood] = useState(null);
  const [error, setError] = useState('');

  const handleVibeChange = (text) => {
    setVibe(text);
    setSelectedMood(null);
    setError('');
  };

  const handleClearVibe = () => {
    setVibe('');
  };

  // Select a predefined mood
  const handleMoodSelect = (mood) => {
    setSelectedMood(mood.label);
    setVibe('');
    setError('');
  };

  // Find movies based on the entered or selected vibe
  const handleFindMovies = () => {
    Keyboard.dismiss();

    const searchVibe = vibe.trim() || selectedMood;

    if (!searchVibe) {
      setError('Please enter your vibe or select a mood.');
      return;
    }

    const genreIds = getGenresFromVibe(searchVibe);

    if (!genreIds || genreIds.length === 0) {
      setError('We could not recognize that vibe. Try another description!');
      return;
    }

    setError('');
    navigation.navigate('Recommendations', {
      vibe: searchVibe,
      genreIds,
    });
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      <Header />

      <View style={styles.hero}>
        <Text style={styles.eyebrow}>
          YOUR NEXT MOVIE STARTS HERE
        </Text>

        <Text style={styles.title}>
          What's your <Text style={styles.highlight}>vibe?</Text>
        </Text>

        <Text style={styles.subtitle}>
          Tell us how you're feeling. We'll find the perfect movie for you.
        </Text>
      </View>

      <Text style={styles.moodTitle}>Pick Your Mood</Text>

      <View style={styles.moodGrid}>
        {moods.map((mood) => (
          <VibeButton
            key={mood.label}
            mood={mood}
            selected={selectedMood === mood.label}
            onPress={() => handleMoodSelect(mood)}
          />
        ))}
      </View>

      <View style={styles.orContainer}>
        <View style={styles.line} />
        <Text style={styles.orText}>OR DESCRIBE YOUR VIBE</Text>
        <View style={styles.line} />
      </View>

      <View style={styles.searchContainer}>
        <Ionicons name="sparkles-outline" size={21} color="#A78BFA" />

        <TextInput
          style={styles.input}
          placeholder="Something dark and mysterious..."
          placeholderTextColor="#77738B"
          value={vibe}
          onChangeText={handleVibeChange}
          multiline={false}
          returnKeyType="search"
          onSubmitEditing={handleFindMovies}
        />

        {vibe.length > 0 && (
          <TouchableOpacity onPress={handleClearVibe}>
            <Ionicons name="close-circle" size={20} color="#77738B" />
          </TouchableOpacity>
        )}
      </View>

      {error !== '' && (
        <Text style={styles.errorText}>{error}</Text>
      )}

      <TouchableOpacity
        style={styles.findButton}
        onPress={handleFindMovies}
        activeOpacity={0.8}
      >
        <Text style={styles.findButtonText}>Find My Movies</Text>
        <Ionicons name="arrow-forward" size={20} color="#FFFFFF" />
      </TouchableOpacity>

      <Text style={styles.footer}>
        DISCOVER SOMETHING YOU'LL LOVE
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100E19',
  },
  content: {
    paddingHorizontal: 22,
    paddingTop: 55,
    paddingBottom: 35,
  },
  hero: {
    marginTop: 40,
    marginBottom: 35,
    alignItems: 'center',
  },
  eyebrow: {
    color: '#A78BFA',
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 2,
    marginBottom: 16,
    textAlign: 'center',
  },
  title: {
    color: '#FFFFFF',
    fontSize: 38,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  highlight: {
    color: '#A78BFA',
  },
  subtitle: {
    color: '#AAA6B8',
    fontSize: 15,
    lineHeight: 23,
    marginTop: 14,
    textAlign: 'center',
    paddingHorizontal: 10,
  },
  moodTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 18,
  },
  moodGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  orContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: 25,
  },
  line: {
    flex: 1,
    height: 1,
    backgroundColor: '#383345',
  },
  orText: {
    color: '#8E899F',
    fontSize: 10,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    marginHorizontal: 12,
  },
  searchContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#201D2D',
    borderWidth: 1,
    borderColor: '#39334D',
    borderRadius: 15,
    paddingHorizontal: 15,
    height: 62,
  },
  input: {
    flex: 1,
    color: '#FFFFFF',
    fontSize: 14,
    marginLeft: 11,
  },
  errorText: {
    color: '#FF7777',
    fontSize: 13,
    marginTop: 15,
    textAlign: 'center',
  },
  findButton: {
    backgroundColor: '#7654E8',
    height: 57,
    borderRadius: 15,
    marginTop: 24,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 12,
  },
  findButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  footer: {
    color: '#696477',
    textAlign: 'center',
    fontSize: 10,
    letterSpacing: 2,
    marginTop: 28,
  },
});
