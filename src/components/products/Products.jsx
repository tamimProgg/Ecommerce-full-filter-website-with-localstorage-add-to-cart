import { useState } from "react"

const Products = () => {
    const categories = ['All', 'Mens', 'Womens', 'Kids', 'New Arrivals', 'On Sale']

    const [activeTab, setActiveTab] = useState('All')

    


  return (
    <section className="py-10 container mx-auto">
        {/* Tabs */}
        <div className="flex gap-3 justify-center items-center">
            {categories.map((category) => (
                <button key={category} className= {`px-8 py-2  border-0 outline-0 rounded text-xs cursor-pointer ${activeTab === category ? 'bg-gray-600 text-white' : 'bg-gray-200 text-gray-800' }`} onClick={() =>setActiveTab(category)} >{category}</button>
            ))}
        </div>
    </section>
  )
}
export default products