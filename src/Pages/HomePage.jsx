import { useEffect, useState } from 'react'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation, Pagination } from 'swiper/modules'
import { FaHeart, FaShoppingCart, FaStar } from 'react-icons/fa'
import HomePageSections from '../Components/HomePageSections'
import {
  getFeaturedGames,
  getUpcomingGames,
  getTrendingGames,
  getTopRatedGames,
  getPopularGames,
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
