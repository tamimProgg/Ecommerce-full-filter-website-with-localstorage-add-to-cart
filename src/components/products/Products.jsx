import { useState } from "react"
import ProductList from './Product'
import { GoHeartFill } from "react-icons/go"

const Products = ({searchTerm, addToCart, addToWishList, wishList}) => {
    const categories = ['All', 'Mens', 'Womens', 'Kids', 'New Arrivals', 'On Sale']

    const [activeTab, setActiveTab] = useState('All')

    const filteredItems = ProductList.filter((item) => {
       const matchesCategory = 
        (activeTab === 'All') ||
        (activeTab === 'New Arrivals' && item.newArrival) ||
        (activeTab === 'On Sale' && item.onSale) ||
        (activeTab === item.category)

       const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) 

       return matchesCategory && matchesSearch
})

    const renderProducts = filteredItems.map((product) => (
        //Card
        <div key={product.id} className="bg-zinc-100 rounded p-3 shadow">
            <div className="flex justify-between items-center py-1.5">
                <button className={`text-3xl  ${wishList.some(item => item.id === product.id) ? `text-red-600` : `text-zinc-300`}`} onClick={() => addToWishList(product)}>
                    <GoHeartFill />
                </button>
               <div>
                {
                    (product.onSale || product.newArrival) && (
                         <span className={`px-3 py-1 ounded-md shadow ${product.onSale ? `bg-red-600 text-white ` : `bg-green-600 text-white`}`}>
                            {product.onSale ? 'Sale' : 'New'}
                         </span>
                    )
                }
               </div>
            </div>

            {/* Product Image */}
            <div className="w-full object-cover">
                <img src= {product.image} alt= {product.name} />
            </div>
             {/* Product Details */}
                <div className="text-center mt-3">
                    <h3 className="text-xl font-semibold">{product.name}</h3>
                    <div className={`${product.onSale ? 'mt-1 mb-4 flex items-center justify-between' : 'mt-1 mb-4'} `}>
                        {
                            product.onSale && (
                                <span className="text-gray-600 font-semibold text-lg line-through">${product.oldPrice.toFixed(2)}</span>
                            )
                        }
                        <span className="text-red-600 font-semibold text-lg">${product.price.toFixed(2)}</span>
                    </div>
                    <button className="bg-blue-600 text-white text-lg py-1.5 w-full cursor-pointer rounded-lg shadow active:bg-blue-700" onClick={() =>addToCart(product)}>Add To Cart</button>
                </div>
        </div>
    ))

    


  return (
    <section id="product-section" className="py-10 container mx-auto">
        {/* Tabs */}
        <div className="flex gap-3 justify-center items-center">
            {categories.map((category) => (
                <button key={category} className= {`px-8 py-2  border-0 outline-0 rounded text-xs cursor-pointer ${activeTab === category ? 'bg-gray-600 text-white' : 'bg-gray-200 text-gray-800' }`} onClick={() =>setActiveTab(category)} >{category}</button>
            ))}
        </div>

        {/* Products Listing */}
        <div className="grid grid-cols-4 gap-9 py-12">
            {
                filteredItems.length === 0 ? <p className="col-span-4 text-center text-gray-700 text-lg">No Products Found</p> : renderProducts
            }
        </div>
    </section>
  )
}
export default Products