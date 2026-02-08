import banner from '../../assets/banner.jpg'

const Banner = () => {
  return (
    <section className="mt-27 h-[60vh] bg-cover bg-top" style={{backgroundImage: `url(${banner})`}}>
        <div className='container mx-auto h-100 flex flex-col justify-center gap-3.5'>
            <h1 className='text-red-600 text-9xl uppercase font-bold tracking-tight'>Big Sale!</h1>
            <h2 className='text-zinc-800 text-3xl '>Up to 50% OFF - Limited Time Only</h2>
            <div className='text-6xl font-bold text-zinc-800 flex gap-x-3 mt-5 '>
                <span className='bg-zinc-800 text-white p-3'>00</span>:
                <span className='bg-zinc-800 text-white p-3'>00</span>:
                <span className='bg-zinc-800 text-white p-3'>00</span>
            </div>
        </div>
    </section>
  )
}
export default Banner