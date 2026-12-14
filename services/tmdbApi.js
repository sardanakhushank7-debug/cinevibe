
import axios from 'axios';

// Read the TMDB API key from the environment file
const API_KEY = process.env.EXPO_PUBLIC_TMDB_API_KEY;

// TMDB API configuration
const tmdb = axios.create({
  baseURL: 'https://api.themoviedb.org/3',
  params: {
    api_key: API_KEY,
  },
});

// Get movies based on selected genres and page number
export const getMoviesByGenres = async (genreIds, page = 1) => {
  if (!API_KEY || API_KEY === 'PASTE_YOUR_TMDB_API_KEY_HERE') {
    throw new Error('Please add your TMDB API key to the .env file.');
  }

  try {
    const response = await tmdb.get('/discover/movie', {
      params: {
        // The pipe symbol means match ANY selected genre
        with_genres: genreIds.join('|'),
        sort_by: 'popularity.desc',
        include_adult: false,
        language: 'en-US',
        page: page,
      },
    });

    // Return the complete response for pagination
    return response.data;
  } catch (error) {
    console.log('Movie API Error:', error.message);
    throw new Error('Unable to load movies. Please try again.');
  }
};

// Get detailed information about a selected movie
export const getMovieDetails = async (movieId) => {
  if (!API_KEY || API_KEY === 'PASTE_YOUR_TMDB_API_KEY_HERE') {
    throw new Error('Please add your TMDB API key to the .env file.');
  }

  try {
    const response = await tmdb.get(`/movie/${movieId}`, {
      params: {
        language: 'en-US',
      },
    });

    return response.data;
  } catch (error) {
    console.log('Movie Details Error:', error.message);
    throw new Error('Unable to load movie details.');
  }
};

// Create a complete movie poster URL
export const getPosterUrl = (path) => {
  if (!path) return null;

  return `https://image.tmdb.org/t/p/w500${path}`;
};

// Create a movie backdrop URL
export const getBackdropUrl = (path) => {
  if (!path) return null;

  return `https://image.tmdb.org/t/p/w780${path}`;
};
