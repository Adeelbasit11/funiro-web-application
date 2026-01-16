import React from 'react'
import './App.css'
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/home/Navbar/Navbar";
import Home from './pages/Home/Home'
import Shop from './pages/Shop/Shop'
import Contact from './pages/Contact/Contact'




function App() {

  return (
    <>

    <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/shop" element={<Shop />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>

      {/* <Home/> */}
    </>
  )
}

export default App
