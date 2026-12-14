
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { getPosterUrl } from '../services/tmdbApi';

export default function MovieCard({ movie, onPress }) {
  const poster = getPosterUrl(movie.poster_path);

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.8}
    >
      {poster ? (
        <Image source={{ uri: poster }} style={styles.poster} />
      ) : (
        <View style={[styles.poster, styles.noPoster]}>
          <Ionicons name="film-outline" size={35} color="#A78BFA" />
        </View>
      )}

      <View style={styles.info}>
        <Text style={styles.title} numberOfLines={2}>
          {movie.title}
        </Text>

        <Text style={styles.year}>
          {movie.release_date
            ? movie.release_date.substring(0, 4)
            : 'Release date unavailable'}
        </Text>

        <View style={styles.ratingContainer}>
          <Ionicons name="star" size={15} color="#FFC857" />

          <Text style={styles.rating}>
            {movie.vote_average
              ? movie.vote_average.toFixed(1)
              : 'N/A'}
          </Text>
        </View>

        <Text style={styles.overview} numberOfLines={2}>
          {movie.overview || 'No description available.'}
        </Text>
      </View>

      <Ionicons
        name="chevron-forward"
        size={20}
        color="#918AA5"
        style={styles.arrow}
      />
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#201D2D',
    borderRadius: 15,
    marginBottom: 16,
    padding: 11,
    borderWidth: 1,
    borderColor: '#39334D',
    alignItems: 'center',
  },
  poster: {
    width: 105,
    height: 145,
    borderRadius: 10,
    backgroundColor: '#302B40',
  },
  noPoster: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  info: {
    flex: 1,
    marginLeft: 13,
    marginRight: 5,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
    lineHeight: 21,
  },
  year: {
    color: '#9992A8',
    fontSize: 12,
    marginTop: 6,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 10,
    gap: 5,
  },
  rating: {
    color: '#FFC857',
    fontSize: 13,
    fontWeight: 'bold',
  },
  overview: {
    color: '#B5B0C1',
    fontSize: 11,
    lineHeight: 16,
    marginTop: 9,
  },
  arrow: {
    marginLeft: 3,
  },
});
