import './App.css'
import { Routes, Route, Navigate } from 'react-router-dom'
import NavBar from './Components/NavBar'
import Footer from './Components/Footer'
import HomePage from './Pages/HomePage'
import BrowsePage from './Pages/BrowsePage'
import Categories from './Pages/Categories'
import AboutPage from './Pages/AboutPage'
import LoginPage from './Pages/loginPage'
import RegisterPage from './Pages/registerPage'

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
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/categories" element={<Categories />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/login" element={<LoginPage onSubmit={handleLogin} />} />
        <Route path="/register" element={<RegisterPage onSubmit={handleRegister} />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <Footer />
    </>
  )
}

export default App
