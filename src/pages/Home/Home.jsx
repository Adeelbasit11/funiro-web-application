import React from 'react'
import Navbar from '../../components/home/Navbar/Navbar'
import Hero from '../../components/home/Hero/Hero'
import BrowseRange from '../../components/home/BrowseRange/BrowseRange'
import OurProducts from '../../components/home/OurProducts/OurProducts'
import Footer from '../../components/home/Footer/Footer'
import Inspiration from '../../components/home/Inspiration/Inspiration'
import FurniroGallery from '../../components/home/FurniroGallery/FurniroGallery'


function Home() {
  return (
    <div>

        {/* <Navbar/> */}
        <Hero/>
        <BrowseRange/>
        <OurProducts/>
        <Inspiration/>
        <FurniroGallery/>
        <Footer/>
      
    </div>
  )
}

export default Home
