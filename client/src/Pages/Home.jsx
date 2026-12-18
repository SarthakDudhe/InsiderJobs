import React from 'react'
import Navbar from '../components/Navbar'
import Hero from '../components/Hero'
import Features from '../components/Features'
import AppDownload from '../components/AppDownload'
import Footer from '../components/Footer'
import '../landing.css'

const Home = () => (
  <div className='site-home'>
    <Navbar />
    <main><Hero /><Features /><AppDownload /></main>
    <Footer />
  </div>
)

export default Home
