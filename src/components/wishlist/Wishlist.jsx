import Jeans from '../../assets/jeans.png'

const Wishlist = ({activePanel, handleClosePanel}) => {
  return (
    <div className={`flex flex-col justify-between gap-5 shadow-lg fixed bg-gray-200 top-0 z-60 w-md right-0 bottom-0 py-7 left-auto px-10 transform transition-transform duration-300 ${activePanel === 'wishlist' ? 'translate-x-0' : 'translate-x-full'}`}>
            <div>
                <h3 className="text-3xl text-center font-bold text-zinc-800">Your Wishlist</h3>
            </div>
            {/* Card Items */}
            <div className="flex-1">
                {/* Product Card */}
                <div className="flex items-center gap-5 px-3 py-2 shadow-lg bg-white">
                    {/* Product Image */}
                    <div className="w-20 h-20">
                        <img src= {Jeans} alt="" />
                    </div>
    
                    {/* Product Details */}
                    <div className='flex-1'>
                        <div className='flex justify-between border-b border-gray-300 pb-2'>
                            <h4 className='font-semibold text-zinc-800 text-lg'>Jeans</h4>
                            <p>Date:</p>
                        </div>
                        <div className='flex justify-between items-center py-4'>
                                <span>$0.00</span>
                                <button className='bg-blue-600 text-white px-4 py-2 rounded shadow active:shadow-none active:bg-blue-800 transition-all cursor-pointer'>Add to Cart</button>
                               
                                
                        </div>
                    </div>
    
                </div>
            </div>
            
    
            <div className="flex gap-x-2 mt-5">
                <button className="bg-red-600 text-gray-100 flex-1 py-3 cursor-pointer rounded shadow hover:bg-red-800 transition-colors" onClick={handleClosePanel}>Close</button>
                <button className="bg-blue-600 text-gray-100 flex-1 py-3 cursor-pointer rounded shadow hover:bg-blue-800 transition-colors">Clear All</button>
            </div>
        </div>
  )
}
export default Wishlist