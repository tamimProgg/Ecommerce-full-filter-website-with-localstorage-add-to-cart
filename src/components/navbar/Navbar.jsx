import { IoSearch } from 'react-icons/io5'
import logo from '../../assets/logo.png'
import { GoHeartFill } from 'react-icons/go'
import { HiShoppingBag } from 'react-icons/hi2'

const Navbar = () => {
  return (
    <header className='fixed top-0 right-0 left-0'>
        <nav className='container mx-auto flex py-6 items-center justify-between'>

            {/* Logo */}
           <a href="#" className='flex w-15 h-15 bg-zinc-100 rounded-full'>
            <img src= {logo} alt="Logo" className='w-full h-full object-contain p-2' />
           </a>

           {/* Nav action */}
           <div className='flex items-center gap-x-5'>

            {/* Search Bar */}
            <div className='flex gap-x-2 p-1.5 rounded-full border-2 border-blue-600'>
                <input type="text" autoComplete='off' placeholder='Search...' name='search' id='search' className='py-1.5 pl-4 outline-none' />
                <button className='flex items-center justify-center px-2 w-10 h-10 rounded-full bg-blue-600 text-white'>
                    <IoSearch />
                </button>
            </div>

            {/* Icons */}
            <button className='text-2xl text-zinc-800 relative'>
                <GoHeartFill />
                <span className='flex justify-center items-center bg-red-600 w-5 h-5 text-white rounded-full text-xs absolute top-3 right-3 border border-white'>1</span>
            </button>

            <button className='text-2xl text-zinc-800 relative'>
                <HiShoppingBag />
                <span className='flex justify-center items-center bg-red-600 w-5 h-5 text-white rounded-full text-xs absolute top-3 right-3 border border-white'>1</span>
            </button>
           </div>
        </nav>
    </header>
  )
}
export default Navbar