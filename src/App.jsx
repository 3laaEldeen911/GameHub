import './App.css'
import { Routes, Route } from 'react-router-dom'
import NavBar from './Components/NavBar'
import HomePage from './Pages/HomePage'
import BrowsePage from './Pages/BrowsePage'
import Categories from './Pages/Categories'
import AboutPage from './Pages/AboutPage'

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/browse" element={<BrowsePage />} />
        <Route path="/Categories" element={<Categories />} />
        <Route path="/about" element={<AboutPage />} />
      </Routes>
    </>
  )
}

export default App
