import axios from 'axios'

// One simple Axios instance for all RAWG requests.
const api = axios.create({
  baseURL: 'https://api.rawg.io/api',
  params: {
    key: 'f933abb393c7462dab8b12f34dfaaf4f',
  },
})

// Get featured games for the hero slider.
export async function getFeaturedGames() {
  const response = await api.get('/games', {
    params: {
      ordering: '-rating',
      page_size: 4,
    },
  })

  return response.data.results
}

// Get upcoming games for the upcoming section.
export async function getUpcomingGames() {
  const response = await api.get('/games', {
    params: {
      ordering: '-released',
      page_size: 4,
    },
  })

  return response.data.results
}

// Get trending games for the trending section.
export async function getTrendingGames() {
  const response = await api.get('/games', {
    params: {
      ordering: '-added',
      page_size: 4,
    },
  })

  return response.data.results
}

// Get top rated games for the best sellers section.
export async function getTopRatedGames() {
  const response = await api.get('/games', {
    params: {
      ordering: '-rating',
      page_size: 4,
    },
  })

  return response.data.results
}

// Get popular games for the best deals section.
export async function getPopularGames() {
  const response = await api.get('/games', {
    params: {
      ordering: '-metacritic',
      page_size: 4,
    },
  })

  return response.data.results
}

// Search for games by name.
export async function searchGames(query) {
  const response = await api.get('/games', {
    params: {
      search: query,
      page_size: 6,
    },
  })

  return response.data.results
}

// Get full details for one specific game.
export async function getGameDetails(id) {
  const response = await api.get(`/games/${id}`)

  return response.data
}
