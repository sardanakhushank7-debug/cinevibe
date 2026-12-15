import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import MovieCard from '../components/MovieCard';
import { getMoviesByGenres } from '../services/tmdbApi';

export default function RecommendationsScreen({ navigation, route }) {
  const { vibe, genreIds } = route.params;

  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [retry, setRetry] = useState(0);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);

  // Load the first page of recommendations
  useEffect(() => {
    const fetchMovies = async () => {
      try {
        setLoading(true);
        setError('');
        setMovies([]);
        setPage(1);

        const result = await getMoviesByGenres(genreIds, 1);

        setMovies(result.results || []);
        setTotalPages(Math.min(result.total_pages || 1, 500));
      } catch (err) {
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    };

    fetchMovies();
  }, [genreIds, retry]);

  // Load additional movies when the user reaches the bottom
  const loadMoreMovies = async () => {
    if (loading || loadingMore || page >= totalPages || error) {
      return;
    }

    try {
      setLoadingMore(true);

      const nextPage = page + 1;
      const result = await getMoviesByGenres(genreIds, nextPage);

      setMovies((previousMovies) => {
        const existingIds = new Set(previousMovies.map((movie) => movie.id));

        const newMovies = (result.results || []).filter(
          (movie) => !existingIds.has(movie.id)
        );

        return [...previousMovies, ...newMovies];
      });

      setPage(nextPage);
    } catch (err) {
      console.log('Load More Error:', err.message);
    } finally {
      setLoadingMore(false);
    }
  };

  const openMovieDetails = (movieId) => {
    navigation.navigate('MovieDetails', {
      movieId: movieId,
    });
  };

  // Display each movie using the reusable MovieCard
  const renderMovie = ({ item }) => {
    return (
      <MovieCard
        movie={item}
        onPress={() => openMovieDetails(item.id)}
      />
    );
  };

  // Loading indicator at the bottom of the movie list
  const renderFooter = () => {
    if (loadingMore) {
      return (
        <View style={styles.footer}>
          <ActivityIndicator size="small" color="#A78BFA" />
          <Text style={styles.footerText}>Finding more movies...</Text>
        </View>
      );
    }

    if (page >= totalPages && movies.length > 0) {
      return (
        <Text style={styles.footerText}>
          You've reached the end of your recommendations.
        </Text>
      );
    }

    return null;
  };

  return (
    <View style={styles.container}>
      <View style={styles.navigationBar}>
        <TouchableOpacity
          onPress={() => navigation.goBack()}
          style={styles.backButton}
        >
          <Ionicons name="arrow-back" size={23} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <View style={styles.header}>
        <Text style={styles.headerTitle}>Your Recommendations</Text>
        <Text style={styles.headerSubtitle}>Movies for your vibe</Text>
      </View>

      <View style={styles.vibeBox}>
        <Ionicons name="sparkles" size={25} color="#A78BFA" />

        <Text style={styles.vibeText} numberOfLines={2}>
          Vibe: {vibe}
        </Text>
      </View>

      {loading ? (
        <View style={styles.center}>
          <ActivityIndicator size="large" color="#A78BFA" />
          <Text style={styles.message}>
            Finding your perfect movies...
          </Text>
        </View>
      ) : error ? (
        <View style={styles.center}>
          <Ionicons
            name="cloud-offline-outline"
            size={45}
            color="#A78BFA"
          />

          <Text style={styles.errorTitle}>Oops! Something went wrong.</Text>
          <Text style={styles.message}>{error}</Text>

          <TouchableOpacity
            style={styles.retryButton}
            onPress={() => setRetry((value) => value + 1)}
          >
            <Text style={styles.retryText}>Try Again</Text>
          </TouchableOpacity>
        </View>
      ) : (
        <View style={styles.resultsContainer}>
          <View style={styles.resultsHeader}>
            <Text style={styles.resultsTitle}>
              Recommended Movies
            </Text>

            <Text style={styles.resultsCount}>
              {movies.length} found
            </Text>
          </View>

          <FlatList
            data={movies}
            keyExtractor={(item) => item.id.toString()}
            renderItem={renderMovie}
            showsVerticalScrollIndicator={false}
            contentContainerStyle={styles.list}
            onEndReached={loadMoreMovies}
            onEndReachedThreshold={0.5}
            ListFooterComponent={renderFooter}
            ListEmptyComponent={
              <Text style={styles.message}>
                No movies found. Try another vibe.
              </Text>
            }
          />
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#100E19',
    paddingTop: 55,
    paddingHorizontal: 20,
  },
  navigationBar: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  backButton: {
    width: 43,
    height: 43,
    borderRadius: 13,
    backgroundColor: '#252038',
    justifyContent: 'center',
    alignItems: 'center',
  },
  header: {
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 24,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 26,
    fontWeight: 'bold',
    textAlign: 'center',
  },
  headerSubtitle: {
    color: '#9992A8',
    fontSize: 14,
    marginTop: 8,
    textAlign: 'center',
  },
  vibeBox: {
    alignItems: 'center',
    backgroundColor: '#252038',
    borderRadius: 16,
    padding: 18,
    marginBottom: 25,
    gap: 10,
  },
  vibeText: {
    color: '#D7CFFF',
    fontSize: 14,
    textAlign: 'center',
  },
  resultsContainer: {
    flex: 1,
  },
  resultsHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 17,
    gap: 10,
  },
  resultsTitle: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
  },
  resultsCount: {
    color: '#A78BFA',
    fontSize: 12,
    fontWeight: 'bold',
  },
  list: {
    paddingBottom: 30,
  },
  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  message: {
    color: '#AAA6B8',
    fontSize: 14,
    textAlign: 'center',
    marginTop: 14,
    lineHeight: 22,
  },
  errorTitle: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
    marginTop: 17,
    textAlign: 'center',
  },
  retryButton: {
    backgroundColor: '#7654E8',
    paddingHorizontal: 27,
    paddingVertical: 13,
    borderRadius: 12,
    marginTop: 22,
  },
  retryText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
  footer: {
    alignItems: 'center',
    paddingVertical: 20,
    gap: 10,
  },
  footerText: {
    color: '#9992A8',
    fontSize: 12,
    textAlign: 'center',
    paddingVertical: 18,
  },
});
