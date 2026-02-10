const OrderPlaced = ({setOrderPlaced}) => {
  return (
    <section className="flex items-center justify-center fixed inset-0 z-40 bg-black/70">
         <div className="bg-gray-100 p-10 w-xl shadow-xl rounded">
               <h2 className="text-3xl text-green-800 font-bold pb-5 text-center">Order Placed Succesfully!</h2>
               <p className="text-2xl font-semibold text-gray-600 text-center py-2">Thanks for your purchase!</p>
                <div className="flex justify-center py-5">
                    <button className="flex-1 px-4 py-2 bg-red-600 text-gray-100 text-lg font-semibold rounded shadow active:bg-red-700 cursor-pointer" onClick={() => setOrderPlaced(false)} >Close</button>
                </div>
               </div>
                
    </section>
  )
}
export default OrderPlaced