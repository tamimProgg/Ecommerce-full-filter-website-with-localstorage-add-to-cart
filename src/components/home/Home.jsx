import { useState } from "react"
import Banner from "../banner/Banner"
import Navbar from "../navbar/Navbar"
import Products from "../products/Products"
import Cart from "../cart/Cart"
import Wishlist from "../wishlist/Wishlist"
import Checkout from "../checkout/Checkout"
import OrderPlaced from "../orderPlaced/OrderPlaced"

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [activePanel, setActivePanel] = useState(null)
  const [cart, setCart] = useState([])
  const [checkout, setCheckout] = useState(false)
  const [orederPlaced, setOrderPlaced] = useState(false)
  const [wishList, setWishList] = useState([])

  const handleSearchScroll = () => {
    const section = document.getElementById('product-section')

    if(section) {
      section.scrollIntoView({behavior: 'smooth'})
    }
  }

  const subTotal = cart.reduce((acc, item) => acc + item.price * item.quantity ,0)

  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0)
  const shippingFees = totalItems * 2
  const totalFees = subTotal + shippingFees

  const handlePanel = (tabsName) => {
    setActivePanel((prev) => (
      prev === tabsName ? null : tabsName
    ))
  }

  

  const handleClosePanel = () => setActivePanel(null)

  const removeCart = (item) => {
    setCart(cart.filter(product => product.id !== item.id))
  }

  const increaseQuantity = (product) => {
    setCart(cart.map(item => item.id === product.id ? {...item, quantity: item.quantity + 1} : item))
  }

  const decreaseQuantity = (product) => {
    setCart(cart.map(item => item.id === product.id && item.quantity > 1 ? {...item, quantity: item.quantity - 1} : item))
  }

  const addToCart = (product) => {
    const alreadyAdded = cart.find(item => item.id === product.id )
    if(alreadyAdded){
      alert('Items is already in the cart')
      return
    }
    setCart([...cart, {...product, quantity: 1}])
  }

 const addToWishList = (product) => {
  const isWishList = wishList.some(item => item.id === product.id)

  if (isWishList) {
    setWishList(wishList.filter(item => item.id !== product.id))
  } else {
    const addDate = new Date().toLocaleDateString()
    setWishList([...wishList, { ...product, addDate }])
  }
}

const clearWishList = () => {
  setWishList([])
}



  return (
    <div>
        <Navbar handleSearchScroll = {handleSearchScroll} setSearchTerm = {setSearchTerm} handlePanel = {handlePanel} totalItems = {totalItems} wishList = {wishList}/>
        <Banner />
        <Products searchTerm = {searchTerm} addToCart = {addToCart} addToWishList = {addToWishList} wishList = {wishList} />
        <Cart activePanel={activePanel} handleClosePanel= {handleClosePanel} cart = {cart} removeCart = {removeCart} increaseQuantity = {increaseQuantity} decreaseQuantity = {decreaseQuantity} subTotal = {subTotal} totalFees = {totalFees} shippingFees = {shippingFees} setCheckout = {setCheckout}  />
        <Wishlist activePanel = {activePanel} handleClosePanel= {handleClosePanel} wishList = {wishList} addToCart={addToCart} clearWishList = {clearWishList} />
        {
          checkout && 
          <Checkout cart ={cart} subTotal = {subTotal} shippingFees = {shippingFees} totalFees = {totalFees} setOrderPlaced = {setOrderPlaced} setCheckout = {setCheckout} setCart={setCart} />
        }

        {
          orederPlaced &&
          <OrderPlaced 
          setOrderPlaced = {setOrderPlaced}
          />
        }
    </div>
  )
}
export default Home