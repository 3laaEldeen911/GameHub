import { FaHeart } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function GameCard({ game }) {
    const hasImage = Boolean(game.background_image)

    return (
        // تم استبدال shadow بـ shadow-md shadow-black/40 ليعطي ظلاً خفيفاً وواضحاً على الخلفيات الداكنة
        <Link to={`/game/${game.id}`} className="group my-7 block overflow-hidden rounded-[2rem] p-4 bg-gradient-to-r from-black/10 to-white/15 backdrop-blur-sm border-none shadow-md shadow-black/40 transition duration-300 hover:scale-[1.02] hover:shadow-lg hover:shadow-black/50">
            
            {/* حاوية الصورة الحاضنة لزر المفضلة */}
            <div className="relative h-[180px] w-full overflow-hidden rounded-2xl bg-slate-900">
                {hasImage ? (
                    <img
                        src={game.background_image}
                        alt={game.name}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-slate-800 to-slate-700 px-4 text-center">
                        <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.35em] text-slate-400">
                            No image
                        </p>
                        <h3 className="text-base font-semibold text-white">{game.name}</h3>
                    </div>
                )}
                <button className="absolute left-3 top-3 rounded-full bg-black/40 backdrop-blur-md p-2.5 text-white transition hover:bg-black/60">
                    <FaHeart className="w-4 h-4" />
                </button>
            </div>

            {/* تفاصيل الكارت السفلي (Card Footer) */}
            <div className="pt-4 px-1 pb-1 flex flex-col gap-2">
                <h3 className="text-lg font-semibold text-white tracking-wide truncate">{game.name}</h3>
                
                <div className="flex items-center justify-between mt-1">
                    <span className="text-lg font-medium text-slate-300">$28.99</span>
                    <button className="flex items-center gap-2 rounded-full bg-white px-5 py-2 text-sm font-semibold text-slate-900 transition hover:bg-slate-200">
                        Add to Cart
                    </button>
                </div>
            </div>
        </Link>
    )
}