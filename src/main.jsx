import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Navbar from './Dashboard.jsx'
import Carousel from './Carousel.jsx'
import Footer from './Footer.jsx'

createRoot(document.getElementById('root')).render(
  <>
    <Navbar />
    <Carousel />
    <Footer />
  </>
)
