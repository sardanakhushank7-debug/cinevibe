CineVibe – Mood-Based Movie Recommendation App
About the Project
CineVibe is a mobile movie recommendation application built using React Native and Expo. The purpose of this application is to help users discover movies based on their current mood.
Users can select from predefined moods or enter their own mood. CineVibe matches the mood with relevant movie genres and retrieves movie recommendations using The Movie Database (TMDB) API.
Features
•	Mood Selection: Choose from eight predefined moods:
o	Happy & Fun
o	Dark & Mysterious
o	Romantic
o	Action & Adventure
o	Scary
o	Relaxing
o	Emotional
o	Mind-Bending
•	Custom Mood Input: Enter a custom mood to find relevant movie recommendations.
•	Movie Recommendations: Discover movies based on matching genres.
•	Movie Information: View movie posters, titles, release dates, ratings, and descriptions.
•	Movie Details: Open individual movies to see additional information, including genres and runtime.
•	Load More Movies: Browse additional recommendations through pagination.
•	Error Handling: Displays loading indicators and error messages when requests fail.
Technologies Used
•	React Native
•	Expo
•	JavaScript
•	TMDB API
•	Axios
•	React Navigation
•	React Hooks
•	FlatList
Project Structure
CineVibe/
│
├── components/
│   ├── Header.js
│   ├── MovieCard.js
│   └── VibeButton.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── RecommendationsScreen.js
│   └── MovieDetailsScreen.js
│
├── services/
│   └── tmdbApi.js
│
├── utils/
│   └── vibeMapping.js
│
├── assets/
├── App.js
├── app.json
├── package.json
└── README.md
API
CineVibe uses The Movie Database (TMDB) API to retrieve movie information, including:
•	Movie titles
•	Posters and backdrops
•	Release dates
•	Ratings
•	Genres
•	Movie descriptions
•	Runtime
Movie data is retrieved dynamically through API requests using Axios.
Team Members
•	Khushank Sardana
•	Raschit Singh Bhangu
Purpose
This project was developed to demonstrate mobile application development using React Native, API integration, navigation, reusable components, and state management.
Acknowledgements
Movie information and images are provided by TMDB.
This product uses the TMDB API but is not endorsed or certified by TMDB.
