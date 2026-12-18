import { Link } from 'react-router-dom'

export default function PlaceholderPage({ title, description }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#070F2B] px-6 py-16 text-white">
      <section className="w-full max-w-md rounded-2xl border border-white/10 bg-[#0d1535] p-8 text-center">
        <h1 className="mb-3 text-2xl font-bold">{title}</h1>
        <p className="mb-6 text-slate-400">{description}</p>
        <Link to="/login" className="inline-block rounded-xl bg-[#231d65] px-5 py-2.5 font-semibold hover:bg-[#2e2685]">
          Back to login
        </Link>
      </section>
    </main>
  )
}
