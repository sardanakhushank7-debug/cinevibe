import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import {
  getMovieDetails,
  getPosterUrl,
  getBackdropUrl,
} from '../services/tmdbApi';

export default function MovieDetailsScreen({ navigation, route }) {
  const { movieId } = route.params;

  const [movie, setMovie] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Load detailed movie information
  useEffect(() => {
    const fetchDetails = async () => {
      try {
        setLoading(true);
        setError('');

        const result = await getMovieDetails(movieId);
        setMovie(result);
      } catch (err) {
        setError(err.message || 'Unable to load movie details.');
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [movieId]);

  const handleGoBack = () => {
    navigation.goBack();
  };

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator size="large" color="#A78BFA" />
        <Text style={styles.loadingText}>Loading movie details...</Text>
      </View>
    );
  }

  if (error || !movie) {
    return (
      <View style={styles.center}>
        <Text style={styles.errorText}>
          {error || 'Movie not found.'}
        </Text>

        <TouchableOpacity
          style={styles.backButton}
          onPress={handleGoBack}
        >
          <Text style={styles.backText}>Go Back</Text>
        </TouchableOpacity>
      </View>
    );
  }

  const backdrop = getBackdropUrl(movie.backdrop_path);
  const poster = getPosterUrl(movie.poster_path);

  const movieRating = movie.vote_average
    ? movie.vote_average.toFixed(1) + ' / 10'
    : 'Not rated';

  const movieRuntime = movie.runtime
    ? `${movie.runtime} minutes`
    : 'N/A';

  return (
    <ScrollView
      style={styles.container}
      showsVerticalScrollIndicator={false}
    >
      <View style={styles.imageContainer}>
        {backdrop ? (
          <Image source={{ uri: backdrop }} style={styles.backdrop} />
        ) : (
          <View style={styles.backdrop} />
        )}

        <View style={styles.backdropOverlay} />

        <TouchableOpacity
          style={styles.backIcon}
          onPress={handleGoBack}
        >
          <Ionicons name="arrow-back" size={24} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <View style={styles.movieHeader}>
          {poster && (
            <Image
              source={{ uri: poster }}
              style={styles.poster}
            />
          )}

          <View style={styles.movieInfo}>
            <Text style={styles.title}>{movie.title}</Text>

            <Text style={styles.year}>
              {movie.release_date || 'Release date unavailable'}
            </Text>

            <View style={styles.ratingContainer}>
              <Ionicons name="star" size={18} color="#FFC857" />

              <Text style={styles.rating}>
                {movieRating}
              </Text>
            </View>
          </View>
        </View>

        <View style={styles.extraInfo}>
          <View style={styles.infoItem}>
            <Ionicons name="calendar-outline" size={22} color="#A78BFA" />

            <Text style={styles.infoLabel}>Release Date</Text>

            <Text style={styles.infoValue}>
              {movie.release_date || 'N/A'}
            </Text>
          </View>

          <View style={styles.infoDivider} />

          <View style={styles.infoItem}>
            <Ionicons name="time-outline" size={22} color="#A78BFA" />

            <Text style={styles.infoLabel}>Runtime</Text>

            <Text style={styles.infoValue}>
              {movieRuntime}
            </Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Genres</Text>

        <View style={styles.genreContainer}>
          {movie.genres?.map((genre) => (
            <View key={genre.id} style={styles.genreTag}>
              <Text style={styles.genreText}>{genre.name}</Text>
            </View>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Overview</Text>

        <Text style={styles.overview}>
          {movie.overview || 'No overview available.'}
        </Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100E19',
  },
  imageContainer: {
    position: 'relative',
  },
  backdrop: {
    width: '100%',
    height: 260,
    backgroundColor: '#252038',
  },
  backdropOverlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'rgba(20,15,30,0.8)',
    opacity: 0.3,
  },
  backIcon: {
    position: 'absolute',
    top: 55,
    left: 20,
    backgroundColor: 'rgba(20,15,30,0.8)',
    width: 45,
    height: 45,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  content: {
    padding: 20,
    paddingBottom: 40,
  },
  movieHeader: {
    alignItems: 'center',
    marginTop: -130,
  },
  poster: {
    width: 150,
    height: 225,
    borderRadius: 14,
    borderWidth: 2,
    borderColor: '#39334D',
    backgroundColor: '#252038',
  },
  movieInfo: {
    alignItems: 'center',
    width: '100%',
    marginTop: 20,
  },
  title: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    lineHeight: 33,
    textAlign: 'center',
  },
  year: {
    color: '#AAA6B8',
    fontSize: 13,
    marginTop: 8,
    textAlign: 'center',
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#252038',
    borderRadius: 20,
    marginTop: 14,
    paddingVertical: 9,
    paddingHorizontal: 16,
    gap: 7,
  },
  rating: {
    color: '#FFC857',
    fontWeight: 'bold',
    fontSize: 14,
  },
  extraInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#252038',
    borderRadius: 16,
    marginTop: 28,
    paddingVertical: 20,
    paddingHorizontal: 12,
  },
  infoItem: {
    flex: 1,
    alignItems: 'center',
  },
  infoDivider: {
    width: 1,
    height: 65,
    backgroundColor: '#39334D',
  },
  infoLabel: {
    color: '#8F899F',
    fontSize: 12,
    marginTop: 9,
    textAlign: 'center',
  },
  infoValue: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: '600',
    marginTop: 7,
    textAlign: 'center',
  },
  sectionTitle: {
    color: '#FFFFFF',
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 30,
    marginBottom: 13,
  },
  genreContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 9,
  },
  genreTag: {
    backgroundColor: '#29233E',
    paddingHorizontal: 13,
    paddingVertical: 8,
    borderRadius: 20,
  },
  genreText: {
    color: '#C7B9FF',
    fontSize: 12,
  },
  overview: {
    color: '#B9B4C5',
    fontSize: 14,
    lineHeight: 24,
  },
  center: {
    flex: 1,
    backgroundColor: '#100E19',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  loadingText: {
    color: '#AAA6B8',
    marginTop: 15,
  },
  errorText: {
    color: '#FF7777',
    textAlign: 'center',
  },
  backButton: {
    backgroundColor: '#7654E8',
    padding: 14,
    borderRadius: 12,
    marginTop: 20,
  },
  backText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
