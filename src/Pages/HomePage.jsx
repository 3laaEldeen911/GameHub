import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import { FaHeart, FaShoppingCart, FaStar, FaSearch } from 'react-icons/fa'
import HomePageSections from '../Components/HomePageSections'
import {
  getFeaturedGames,
  getUpcomingGames,
  getTrendingGames,
  getTopRatedGames,
  getPopularGames,
  searchGames,
} from '../api/rawg'
import 'swiper/css'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

export default function HomePage() {
  // State for all sections.
  const [featuredGames, setFeaturedGames] = useState([])
  const [upcomingGames, setUpcomingGames] = useState([])
  const [trendingGames, setTrendingGames] = useState([])
  const [bestSellers, setBestSellers] = useState([])
  const [bestDeals, setBestDeals] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchTerm, setSearchTerm] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [searchLoading, setSearchLoading] = useState(false)

  // Load all API data once when the page opens.
  useEffect(() => {
    async function loadData() {
      try {
        const [featured, upcoming, trending, sellers, deals] = await Promise.all([
          getFeaturedGames(),
          getUpcomingGames(),
          getTrendingGames(),
          getTopRatedGames(),
          getPopularGames(),
        ])

        setFeaturedGames(featured)
        setUpcomingGames(upcoming)
        setTrendingGames(trending)
        setBestSellers(sellers)
        setBestDeals(deals)
      } catch (error) {
        console.error('Failed to load homepage data:', error)
      } finally {
        setLoading(false)
      }
    }

    loadData()
  }, [])

  useEffect(() => {
    if (!searchTerm.trim()) {
      setSearchResults([])
      return
    }

    async function handleSearch() {
      try {
        setSearchLoading(true)
        const results = await searchGames(searchTerm)
        setSearchResults(results)
      } catch (error) {
        console.error('Search failed:', error)
      } finally {
        setSearchLoading(false)
      }
    }

    const timer = setTimeout(handleSearch, 400)
    return () => clearTimeout(timer)
  }, [searchTerm])

  // Show a simple loading spinner while data is being fetched.
  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-cyan-400 border-t-transparent"></div>
          <p className="text-lg">Loading games...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <section className="mb-8 rounded-2xl border border-slate-800 bg-slate-900 p-4 shadow-lg">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-xl font-semibold text-white">Search Games</h2>
              <p className="text-sm text-slate-400">Find your favorite game quickly.</p>
            </div>
            <div className="flex items-center gap-2 rounded-lg border border-slate-700 bg-slate-950 px-3 py-2">
              <FaSearch className="text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search for a game..."
                className="w-full bg-transparent text-sm text-white outline-none sm:w-72"
              />
            </div>
          </div>

          {searchLoading && <p className="mt-3 text-sm text-cyan-400">Searching...</p>}

          {searchResults.length > 0 && (
            <div className="mt-4 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {searchResults.slice(0, 6).map((game) => (
                <a key={game.id} href={`/game/${game.id}`} className="rounded-xl border border-slate-800 bg-slate-950 p-3 transition hover:border-cyan-500">
                  <p className="font-semibold text-white">{game.name}</p>
                  <p className="mt-1 text-sm text-slate-400">⭐ {game.rating}</p>
                </a>
              ))}
            </div>
          )}
        </section>

        {/* Hero slider section */}
        <section className="mb-12">
          <Swiper
            modules={[Navigation, Pagination]}
            navigation
            pagination={{ clickable: true }}
            spaceBetween={20}
            slidesPerView={1}
          >
            {featuredGames.map((game) => (
              <SwiperSlide key={game.id}>
                <div className="relative overflow-hidden rounded-3xl border border-slate-800">
                  <img
                    src={game.background_image || 'https://via.placeholder.com/1200x600'}
                    alt={game.name}
                    loading="eager"
                    decoding="async"
                    className="h-[420px] w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/70 to-transparent" />

                  <div className="absolute left-6 top-8 max-w-xl sm:left-10 sm:top-10">
                    <p className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-cyan-400">
                      Featured Game
                    </p>
                    <h1 className="mb-3 text-3xl font-bold sm:text-5xl">{game.name}</h1>
                    <p className="mb-4 text-sm text-slate-300 sm:text-base">
                      {game.description_raw?.slice(0, 160) || 'A great game waiting to be discovered.'}
                    </p>

                    <div className="mb-5 flex flex-wrap gap-4 text-sm text-slate-300">
                      <span className="flex items-center gap-2">
                        <FaStar className="text-yellow-400" /> {game.rating}
                      </span>
                      <span>Release: {game.released}</span>
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button className="rounded-lg bg-cyan-500 px-4 py-2 font-semibold text-slate-950 transition hover:bg-cyan-400">
                        Buy Now
                      </button>
                      <button className="flex items-center gap-2 rounded-lg border border-slate-600 px-4 py-2 font-semibold text-white transition hover:border-cyan-400 hover:text-cyan-400">
                        <FaHeart /> Wishlist
                      </button>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </section>

        {/* Reusable sections */}
        <HomePageSections title="Upcoming Games" games={upcomingGames} />
        <HomePageSections title="Trending Games" games={trendingGames} />
        <HomePageSections title="Best Sellers" games={bestSellers} />
        <HomePageSections title="Best Deals" games={bestDeals} />
      </div>
    </div>
  )
}
