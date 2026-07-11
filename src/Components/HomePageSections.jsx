import { Swiper, SwiperSlide } from 'swiper/react'
import { Navigation } from 'swiper/modules'
import { FaHeart, FaShoppingCart } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import 'swiper/css'
import 'swiper/css/navigation'

// This component displays a simple horizontal card slider for each section.
export default function HomePageSections({ title, games }) {
  if (!games || games.length === 0) {
    return null
  }

  return (
    <section className="mb-10">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
        <p className="text-sm text-slate-400">Swipe to explore</p>
      </div>

      <Swiper
        modules={[Navigation]}
        navigation
        spaceBetween={20}
        slidesPerView={1}
        breakpoints={{
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
          1280: { slidesPerView: 4 },
        }}
      >
        {games.map((game) => (
          <SwiperSlide key={game.id}>
            <Link to={`/game/${game.id}`} className="group block overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 shadow-lg transition hover:-translate-y-1 hover:border-cyan-500">
              <div className="relative">
                <img
                  src={game.background_image || 'https://via.placeholder.com/600x400'}
                  alt={game.name}
                  loading="lazy"
                  decoding="async"
                  className="h-44 w-full object-cover"
                />
                <button className="absolute right-3 top-3 rounded-full bg-slate-950/70 p-2 text-white transition hover:bg-cyan-500">
                  <FaHeart />
                </button>
              </div>

              <div className="p-4">
                <h3 className="mb-2 text-lg font-semibold text-white">{game.name}</h3>
                <p className="mb-2 text-sm text-slate-400">
                  ⭐ {game.rating} • {game.released?.slice(0, 4) || 'TBA'}
                </p>
                <p className="mb-3 text-sm text-slate-500">
                  {game.genres?.slice(0, 2).map((genre) => genre.name).join(', ') || 'Action'}
                </p>

                <div className="flex items-center justify-between">
                  <span className="text-lg font-bold text-cyan-400">$49.99</span>
                  <button className="flex items-center gap-2 rounded-lg bg-cyan-500 px-3 py-2 text-sm font-medium text-slate-950 transition hover:bg-cyan-400">
                    <FaShoppingCart />
                    Add to Cart
                  </button>
                </div>
              </div>
            </Link>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  )
}
