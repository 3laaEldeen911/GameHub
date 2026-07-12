import { lazy, Suspense } from 'react'
import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './components/NavBar'
import Footer from './components/Footer'
import BrowsePage from './Pages/BrowsePage'
import Categories from './Pages/Categories'
import AboutPage from './Pages/AboutPage'
import LoginPage from './Pages/loginPage'
import RegisterPage from './Pages/registerPage'

const HomePage = lazy(() => import('./Pages/HomePage'))
const GameDetailsPage = lazy(() => import('./Pages/GameDetailsPage'))

function App() {
  const handleLogin = (data) => {
    console.log('login data:', data)
  }

  const handleRegister = (data) => {
    console.log('register data:', data)
  }

  return (
    <>
      <NavBar />
      <Suspense fallback={<div className="flex min-h-screen items-center justify-center bg-slate-950 text-white">Loading...</div>}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/game/:id" element={<GameDetailsPage />} />
          <Route path="/browse" element={<BrowsePage />} />
          <Route path="/categories" element={<Categories />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/login" element={<LoginPage onSubmit={handleLogin} />} />
          <Route path="/register" element={<RegisterPage onSubmit={handleRegister} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Suspense>
      <Footer />
    </>
  )
}

export default App
