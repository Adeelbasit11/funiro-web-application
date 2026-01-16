import React from 'react'
import ShopBanner from '../../components/shop/ShopBanner/ShopBanner'
// import Navbar from '../../components/home/Navbar/Navbar'
import ContactHeader from '../../components/conatct/ContactHeader/ContactHeader'
import ContactSection from '../../components/conatct/ContactSection/ContactSection'
import FeaturesBar from '../../components/shop/FeaturesBar/FeaturesBar'
import Footer from '../../components/home/Footer/Footer'

function Contact() {
  return (
    <div>

        <ShopBanner page="Contact"/>

        <ContactHeader />

        <ContactSection/>

        <FeaturesBar/>

        <Footer/>
      
    </div>
  )
}

export default Contact
