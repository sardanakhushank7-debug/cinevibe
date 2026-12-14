
// TMDB movie genre IDs
const genres = {
  action: 28,
  adventure: 12,
  animation: 16,
  comedy: 35,
  crime: 80,
  documentary: 99,
  drama: 18,
  family: 10751,
  fantasy: 14,
  history: 36,
  horror: 27,
  music: 10402,
  mystery: 9648,
  romance: 10749,
  scifi: 878,
  thriller: 53,
  war: 10752,
  western: 37,
};

// Predefined moods displayed on the Home Screen
export const moods = [
  { label: 'Happy & Fun', icon: 'happy-outline' },
  { label: 'Dark & Mysterious', icon: 'moon-outline' },
  { label: 'Romantic', icon: 'heart-outline' },
  { label: 'Action & Adventure', icon: 'flash-outline' },
  { label: 'Scary', icon: 'skull-outline' },
  { label: 'Relaxing', icon: 'leaf-outline' },
  { label: 'Emotional', icon: 'sad-outline' },
  { label: 'Mind-Bending', icon: 'infinite-outline' },
];

// Connect predefined moods to genres
const moodGenres = {
  'happy & fun': [genres.comedy, genres.family, genres.animation],
  'dark & mysterious': [genres.mystery, genres.thriller, genres.crime],
  romantic: [genres.romance, genres.drama],
  'action & adventure': [genres.action, genres.adventure],
  scary: [genres.horror, genres.thriller],
  relaxing: [genres.family, genres.comedy, genres.drama],
  emotional: [genres.drama, genres.romance],
  'mind-bending': [genres.scifi, genres.mystery, genres.thriller],
};

// Keywords for custom mood descriptions
const keywords = {
  horror: ['scary', 'horror', 'terrifying', 'creepy', 'frightening'],
  thriller: ['suspense', 'suspenseful', 'intense', 'thrilling'],
  mystery: ['mysterious', 'mystery', 'detective', 'puzzle'],
  comedy: ['funny', 'comedy', 'hilarious', 'laugh', 'humorous'],
  romance: ['romantic', 'love', 'relationship', 'dating'],
  action: ['action', 'fight', 'fighting', 'explosive'],
  adventure: ['adventure', 'explore', 'journey'],
  drama: ['emotional', 'sad', 'heartbreaking', 'serious', 'inspiring'],
  scifi: ['sci-fi', 'science fiction', 'futuristic', 'space', 'alien'],
  fantasy: ['fantasy', 'magic', 'magical', 'supernatural'],
  crime: ['crime', 'criminal', 'gangster', 'heist'],
  animation: ['animated', 'animation', 'cartoon'],
  family: ['family', 'kids', 'children'],
  documentary: ['documentary', 'real life', 'true story'],
  music: ['music', 'musical', 'concert'],
  war: ['war', 'military', 'soldier'],
  history: ['historical', 'history', 'ancient'],
  western: ['western', 'cowboy'],
};

// Convert user input into matching genre IDs
export const getGenresFromVibe = (vibe) => {
  const text = vibe.toLowerCase().trim();

  // Check predefined moods first
  if (moodGenres[text]) {
    return moodGenres[text];
  }

  // Find matching keywords
  const matchedGenres = [];

  Object.keys(keywords).forEach((genre) => {
    const hasMatch = keywords[genre].some((keyword) =>
      text.includes(keyword)
    );

    if (hasMatch) {
      matchedGenres.push(genres[genre]);
    }
  });

  return matchedGenres.length > 0 ? matchedGenres : null;
};
