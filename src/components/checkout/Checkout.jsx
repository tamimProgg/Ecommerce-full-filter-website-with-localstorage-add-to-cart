const Checkout = ({cart, subTotal, shippingFees,totalFees, setOrderPlaced, setCheckout, setCart}) => {
    const handlePlaceOrder = () => {
        setCheckout(false)
        setOrderPlaced(true)
        setCart([])
    }

  return (
    <section className="flex items-center justify-center fixed inset-0 z-40 backdrop-blur-xs">
        <div className="bg-gray-100 p-10 w-xl shadow-xl rounded">
               <h2 className="text-3xl text-zinc-800 font-bold pb-5 text-center">Order Summary</h2>
        <div className="pb-10">
            <div className="mb-10">
                {
                 cart.map((item)=>(
                    <div key={item.id} className="flex justify-between items-center border-b border-gray-200 pb-1">
                        <span className="text-blue-800 text-lg font-semibold py-2">{`${item.name} X ${item.quantity}`}</span>
                        <span className="text-blue-800 text-lg font-semibold py-2">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                 ))
                }
            </div>

            <div className="flex flex-col space-y-4">
                <div className="flex justify-between items-center border-b border-gray-200 pb-1">
                <span className="text-zinc-800 text-xl font-semibold">Sub Total : </span>
                <span className="text-zinc-800 text-xl font-semibold">{subTotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-200 pb-1">
                <span className="text-zinc-800 text-xl font-semibold">Shipping & Handling : </span>
                <span className="text-zinc-800 text-xl font-semibold">{shippingFees.toFixed(2)}</span>
            </div>
            <div className="flex justify-between items-center border-b border-gray-200 pb-1">
                <span className="text-blue-800 text-2xl font-bold">Order Total : </span>
                <span className="text-blue-800 text-2xl font-bold">{totalFees.toFixed(2)}</span>
            </div>
            </div>
        </div>

        <div className="flex gap-x-6">
            <button className="bg-red-600 px-4 flex-1 py-2 rounded shadow cursor-pointer text-gray-50 transition-colors duration-200 text-lg active:bg-red-700" onClick={() => setCheckout(false)}>Cancel</button>
            <button className="bg-green-600 flex-1 px-4 py-2 rounded shadow cursor-pointer text-gray-100 transition-colors duration-200 active:bg-green-700" onClick={handlePlaceOrder}>Place Order</button>
        </div>
        </div>
    </section>
  )
}
export default Checkout