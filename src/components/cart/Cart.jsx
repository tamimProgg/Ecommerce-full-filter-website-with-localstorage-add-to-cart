import { FaMinus, FaPlus, FaTrash } from 'react-icons/fa'
import Jeans from '../../assets/jeans.png'

const Cart = ({activePanel, handleClosePanel, cart, removeCart, increaseQuantity, decreaseQuantity, subTotal, totalFees, shippingFees, setCheckout}) => {
  return (
<div className={`flex flex-col justify-between gap-5 shadow-lg fixed bg-gray-200 top-0 z-60 w-md right-0 bottom-0 py-7 left-auto px-10 transform transition-transform duration-300 ${activePanel === 'cart' ? 'translate-x-0' : 'translate-x-full'}`} >
        <div>
            <h3 className="text-3xl text-center font-bold text-zinc-800">Your Cart</h3>
        </div>
        {/* Card Items */}
         <div className='flex-1 flex flex-col gap-3 overflow-y-auto scroll'>
          {cart.length === 0 ? (
  <p className='text-center text-4xl text-gray-500 font-bold'>Your cart is empty</p>
) : (
  cart.map((product, index) => (
    <div key={product.id || index} className={`flex items-center gap-5 px-3 py-2 shadow-lg ${index % 2 === 0 ? 'bg-gray-200' : 'bg-gray-50'}`}>
      <div className="w-20 h-20">
        <img src={product.image} alt={product.name} className="object-cover w-full h-full"/>
      </div>
      <div className="flex-1">
        <div className="flex justify-between border-b border-gray-300 pb-2">
          <h4 className="font-semibold text-zinc-800 text-lg">{product.name}</h4>
          <button className="w-8 h-8 bg-red-600 flex justify-center items-center rounded-full text-white active:bg-red-800 cursor-pointer transition-colors" onClick={() => removeCart(product)}>
            <FaTrash />
          </button>
        </div>
        <div className="flex justify-between py-4">
          <div>
            {product.onSale && <span className="text-gray-600 font-semibold text-lg line-through mr-3">${product.oldPrice.toFixed(2)}</span>}
            <span className="text-red-600 font-semibold text-lg">${product.price.toFixed(2)}</span>
          </div>
          <div className="flex items-center gap-x-5">
            <button className="w-8 h-8 shadow-lg flex justify-center items-center rounded-full text-black cursor-pointer active:shadow-none transition-shadow" onClick={() => decreaseQuantity(product)}><FaMinus /></button>
            <span className="text-md font-bold">{product.quantity || 1}</span>
            <button className="w-8 h-8 shadow-lg flex justify-center items-center rounded-full text-black cursor-pointer active:shadow-none transition-shadow" onClick={() => increaseQuantity(product)}><FaPlus /></button>
          </div>
        </div>
      </div>
    </div>
  ))
)}

         </div>
        {/* Card Subtotal */}
        <div className="space-y-4">
            <div className="flex justify-between pb-1 border-b border-gray-300">
            <span className="text-gray-600 font-semibold text-xl">Subtotal</span>
            <span className="text-gray-600 font-semibold text-xl">${subTotal.toFixed(2)}</span>
        </div>
            <div className="flex justify-between pb-1 border-b border-gray-300">
            <span className="text-gray-600 font-semibold text-xl">Shippings & Handlings</span>
            <span className="text-gray-600 font-semibold text-xl">${shippingFees.toFixed(2)}</span>
        </div>
            <div className="flex justify-between pb-1 border-b border-gray-300">
            <span className="text-blue-600 font-bold text-xl">Order Total</span>
            <span className="text-blue-600 font-bold text-xl">${totalFees.toFixed(2)}</span>
        </div>
        </div>

        <div className="flex gap-x-2 mt-5">
            <button className="bg-red-600 text-gray-100 flex-1 py-3 cursor-pointer rounded shadow hover:bg-red-800 transition-colors" onClick={handleClosePanel}>Close</button>
            <button className={` text-gray-100 flex-1 py-3 rounded   ${cart.length === 0 ? 'bg-gray-300 text-gray-900 cursor-not-allowed' : 'bg-blue-600 shadow cursor-pointer text-white hover:bg-blue-800 transition-colors'}`} disabled= {cart.length === 0} onClick={() => setCheckout(true)} >CheckOut</button>
        </div>
    </div>
  )
}
export default Cart