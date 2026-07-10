import { useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { FaArrowLeft, FaStar } from 'react-icons/fa'
import { getGameDetails } from '../api/rawg'

export default function GameDetailsPage() {
  const { id } = useParams()
  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    async function loadGameDetails() {
      try {
        setLoading(true)
        const data = await getGameDetails(id)
        setGame(data)
      } catch (err) {
        console.error('Failed to load game details:', err)
        setError('Could not load game details right now.')
      } finally {
        setLoading(false)
      }
    }

    loadGameDetails()
  }, [id])

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">
        <div className="text-center">
          <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-cyan-400 border-t-transparent"></div>
          <p className="text-lg">Loading game details...</p>
        </div>
      </div>
    )
  }

  if (error || !game) {
    return (
      <div className="min-h-screen bg-slate-950 px-4 py-10 text-white">
        <div className="mx-auto max-w-4xl rounded-2xl border border-slate-800 bg-slate-900 p-8 text-center">
          <p className="mb-4 text-red-400">{error || 'No game found.'}</p>
          <Link to="/" className="text-cyan-400 underline">
            Go back home
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-950 px-4 py-8 text-white sm:px-6 lg:px-8">
      <div className="mx-auto max-w-6xl">
        <Link to="/" className="mb-6 inline-flex items-center gap-2 text-cyan-400">
          <FaArrowLeft /> Back to Home
        </Link>

        <div className="overflow-hidden rounded-3xl border border-slate-800 bg-slate-900 shadow-xl">
          <img
            src={game.background_image || 'https://via.placeholder.com/1200x700'}
            alt={game.name}
            className="h-80 w-full object-cover sm:h-[420px]"
          />

          <div className="p-6 sm:p-8">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-3xl font-bold">{game.name}</h1>
              <span className="rounded-full bg-cyan-500 px-3 py-1 text-sm font-semibold text-slate-950">
                ${game.metacritic || '49'}.99
              </span>
            </div>

            <div className="mb-5 flex flex-wrap gap-4 text-sm text-slate-300">
              <span className="flex items-center gap-2">
                <FaStar className="text-yellow-400" /> {game.rating}
              </span>
              <span>Release: {game.released}</span>
              <span>Metacritic: {game.metacritic || 'N/A'}</span>
            </div>

            <p className="mb-6 leading-7 text-slate-300">
              {game.description_raw || 'No description available for this game yet.'}
            </p>

            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h2 className="mb-2 text-xl font-semibold">Genres</h2>
                <div className="flex flex-wrap gap-2">
                  {game.genres?.map((genre) => (
                    <span key={genre.id} className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-300">
                      {genre.name}
                    </span>
                  ))}
                </div>
              </div>

              <div>
                <h2 className="mb-2 text-xl font-semibold">Platforms</h2>
                <div className="flex flex-wrap gap-2">
                  {game.platforms?.map((platform) => (
                    <span key={platform.platform.id} className="rounded-full border border-slate-700 px-3 py-1 text-sm text-slate-300">
                      {platform.platform.name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
