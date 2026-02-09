import { useState } from "react"
import Banner from "../banner/Banner"
import Navbar from "../navbar/Navbar"
import Products from "../products/Products"
import Cart from "../cart/Cart"
import Wishlist from "../wishlist/Wishlist"

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activePanel, setActivePanel] = useState(null)
  const [cart, setCart] = useState([])

  const handleSearchScroll = () => {
    const section = document.getElementById('product-section')

    if(section) {
      section.scrollIntoView({behavior: 'smooth'})
    }
  }

  const handlePanel = (tabsName) => {
    setActivePanel((prev) => (
      prev === tabsName ? null : tabsName
    ))
  }

  const handleClosePanel = () => setActivePanel(null)

  const addToCart = (product) => {
    const alreadyAdded = cart.find(item => item.id === product.id)
    if(alreadyAdded){
      alert('Items is already in the cart')
      return
    }
    setCart([...cart, product])
  }
  return (
    <div>
        <Navbar handleSearchScroll = {handleSearchScroll} setSearchTerm = {setSearchTerm} handlePanel = {handlePanel}/>
        <Banner />
        <Products searchTerm = {searchTerm} addToCart = {addToCart} />
        <Cart activePanel={activePanel} handleClosePanel= {handleClosePanel} cart = {cart}/>
        <Wishlist activePanel = {activePanel} handleClosePanel= {handleClosePanel}/>
    </div>
  )
}
export default Home