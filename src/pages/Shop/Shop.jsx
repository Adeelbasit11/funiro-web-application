import React from 'react'
import ShopBanner from '../../components/shop/ShopBanner/ShopBanner'
import ShopFilter from '../../components/shop/ShopFilter/ShopFilter'
import ShopProducts from '../../components/shop/ShopProducts/ShopProducts'
import FeaturesBar from '../../components/shop/FeaturesBar/FeaturesBar'
import Footer from '../../components/home/Footer/Footer' 
import { useState } from "react";
import products from "../../data/ShopProductsData";  // agar array alag file mein hai


function Shop() {

  const [productsPerPage, setProductsPerPage] = useState(16);
  const [sortBy, setSortBy] = useState("default");

  const totalProducts = products.length;

  
  return (
    <div>

      <ShopBanner 
        page="Shop"
      />

      <ShopFilter
        productsPerPage={productsPerPage}
        setProductsPerPage={setProductsPerPage}
        sortBy={sortBy}
        setSortBy={setSortBy}
        totalProducts={totalProducts}  /* Total products */
      />   

      <ShopProducts
        products={products}    /* ye yha se hum products pass kr rha hain props k through "ShopProducts" component ma */
        productsPerPage={productsPerPage}
        sortBy={sortBy}
      />

      <FeaturesBar/>

      <Footer />

    </div>
  )
}

export default Shop
