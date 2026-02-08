import { useState } from "react"
import Banner from "../banner/Banner"
import Navbar from "../navbar/Navbar"
import Products from "../products/Products"

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('')

  const handleSearchScroll = () => {
    const section = document.getElementById('product-section')

    if(section) {
      section.scrollIntoView({behavior: 'smooth'})
    }
  }
  return (
    <div>
        <Navbar handleSearchScroll = {handleSearchScroll} setSearchTerm = {setSearchTerm}/>
        <Banner />
        <Products searchTerm = {searchTerm} />
    </div>
  )
}
export default Home