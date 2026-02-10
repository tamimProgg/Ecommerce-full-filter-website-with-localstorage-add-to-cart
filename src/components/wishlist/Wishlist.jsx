const Wishlist = ({activePanel, handleClosePanel, wishList, addToCart, clearWishList}) => {
    console.log(wishList);
  return (
    <div className={`flex flex-col justify-between gap-5 shadow-lg fixed bg-gray-200 top-0 z-60 w-md right-0 bottom-0 py-7 left-auto px-10 transform transition-transform duration-300 ${activePanel === 'wishlist' ? 'translate-x-0' : 'translate-x-full'}`}>
            <div>
                <h3 className="text-3xl text-center font-bold text-zinc-800">Your Wishlist</h3>
            </div>
            
            
            {/* Card Items */}
            <div className="flex-1 flex flex-col gap-3 rounded overflow-y-auto scroll">
                {/* Product Card */}
                {wishList.length === 0 ? (
  <p className='text-center text-4xl text-gray-500 font-bold'>Your cart is empty</p>
) : (
                    wishList.map((product ,index) => (
                        <div key={product.id} className={`flex items-center gap-5 px-3 py-2 shadow-lg ${index % 2 === 0 ? 'bg-gray-100' : 'bg-gray-50'}`}>
                    {/* Product Image */}
                    <div className="w-20 h-20">
                        <img src= {product.image} alt={product.name} />
                    </div>
    
                    {/* Product Details */}
                    <div className='flex-1'>
                        <div className='flex justify-between border-b border-gray-300 pb-2'>
                            <h4 className='font-semibold text-zinc-800 text-lg'>{product.name}</h4>
                            <p className="text-sm text-gray-600">{product.addDate}</p>
                        </div>
                        <div className={`${product.onSale ? 'mt-1 mb-4 flex items-center justify-between' : 'mt-1 mb-4'} `}>
                        {
                            product.onSale && (
                                <span className="text-gray-600 font-semibold text-lg line-through">${product.oldPrice.toFixed(2)}</span>
                            )
                        }
                        <span className="text-red-600 font-semibold text-lg">${product.price.toFixed(2)}</span>
                    </div>
                        <div className='flex justify-between items-center py-4'>
                                 
                                <button className='bg-blue-600 text-white px-4 py-2 rounded shadow active:shadow-none active:bg-blue-800 transition-all cursor-pointer'onClick={() =>addToCart(product)}>Add to Cart</button>
                               
                                
                        </div>
                    </div>
    
                </div>
                    ))
                ) }
                
            </div>
            
    
            <div className="flex gap-x-2 mt-5">
                <button className="bg-red-600 text-gray-100 flex-1 py-3 cursor-pointer rounded shadow hover:bg-red-800 transition-colors" onClick={handleClosePanel}>Close</button>
                <button className="bg-blue-600 text-gray-100 flex-1 py-3 cursor-pointer rounded shadow hover:bg-blue-800 transition-colors" onClick={clearWishList}>Clear All</button>
            </div>
        </div>
  )
}
export default Wishlist