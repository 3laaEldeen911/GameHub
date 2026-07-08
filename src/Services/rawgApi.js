const API_KEY = "f933abb393c7462dab8b12f34dfaaf4f";
const BASE_URL = "https://api.rawg.io/api";

async function fetchData(endpoint) {
  const response = await fetch(`${BASE_URL}${endpoint}&key=${API_KEY}`);

  if (!response.ok) {
    throw new Error("Failed to fetch data");
  }

  return response.json();
}

// Trending Games
export function getTrendingGames() {
  return fetchData("/games?ordering=-added");
}

// Upcoming Games
export function getUpcomingGames() {
  return fetchData("/games?ordering=-released");
}

// Top Rated Games
export function getTopRatedGames() {
  return fetchData("/games?ordering=-rating");
}

// Popular Games
export function getPopularGames() {
  return fetchData("/games?ordering=-metacritic");
}

// Search
export function searchGames(query) {
  return fetchData(`/games?search=${query}`);
}

// Game Details
export function getGameDetails(id) {
  return fetchData(`/games/${id}?`);
}

// Genres
export function getGenres() {
  return fetchData("/genres?");
}

// Platforms
export function getPlatforms() {
  return fetchData("/platforms?");
}