import { Link, NavLink } from 'react-router-dom'
import { MapPin } from 'lucide-react'
import { FaCaretDown } from 'react-icons/fa'
import { IoCartOutline } from "react-icons/io5";
const Navbar = ({ location, getLocation, openDropdown, setOpenDropdown }) => {
    
    const toggleDropdown = () => {
        setOpenDropdown(!openDropdown)
    }

    return (

        <div className='bg-white py-3 shadow-2xl'>
            <div className="max-w-6xl mx-auto flex justify-between item-center">
                {/*logo */}
                <div className="flex gap-7 items-center">
                    <Link to={'/'}><h1 className="font-bold text-3xl"><span className="text-red-500 font-serif">K</span>aptro</h1></Link>
                    <div className='flex gap-1 cursor-pointer text-gray-700 item-center'>
                        <MapPin className='text-red-500' />
                        <span className='font-semibold '>{location ? <div className='-space-y-2'>
                            <p>{location.county}</p>
                            <p>{location.state}</p>
                        </div> : "Add Address"}</span>
                        <FaCaretDown onClick={toggleDropdown} />
                    </div>
                    {
                        openDropdown ? <div className='w-[250px] h-max shadow-2xl z-50 bg-white fixed top-16 left-60 border-2 p-5 border-gray-100 rounded-md'>
                            <h1 className='font-semibold mb-4 text-xl flex justify-between'>Change Location <span onClick={toggleDropdown}><CgClose /></span></h1>
                            <button onClick={getLocation} className='bg-red-500 text-white px-3 py-1 rounded-md cursor-pointer hover:bg-red-400'>Detect my location</button>
                        </div> : null
                    }
                </div>
                {/*menu section*/}


                <nav className='flex gap-7 item-center'>
                    <ul className='flex gap-7 items-center text-xl font-semibold'>

                        <NavLink to={'/'} className={({ isActive }) => `${isActive ? "border-b-2 transition-all border-red-500" : "text-black"} cursor-pointer`}>
                            <li>Home</li>
                        </NavLink>

                        <NavLink to={"/Product"} className={({ isActive }) => `${isActive ? "border-b-2 transition-all border-red-500" : "text-black"} cursor-pointer`}>
                            <li>Product</li>
                        </NavLink>

                        <NavLink to={"/About"} className={({ isActive }) => `${isActive ? "border-b-2 transition-all border-red-500" : "text-black"} cursor-pointer`}>
                            <li>About</li>
                        </NavLink>

                        <NavLink to={"/Contact"} className={({ isActive }) => `${isActive ? "border-b-2 transition-all border-red-500" : "text-black"} cursor-pointer`}>
                            <li>Contact</li>
                        </NavLink>

                    </ul>
                    <Link to={'/cart'} className='relative'>
                        <IoCartOutline className='h-7 w-7' />
                        <span className='bg-red-500 px-2 rounded-full absolute -top-3 -right-3 text-white'>
                            0
                        </span>
                    </Link>
                    {/*button*/}
                    <header className='flex gap-3 items-center'>

                        <Link to={'/Login'}>
                            <button className='bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-semibold transition-all'>
                                Login
                            </button>
                        </Link>

                        <Link to={'/Signup'}>
                            <button className='bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-lg font-semibold transition-all'>
                                Signup
                            </button>
                        </Link>

                    </header>

                </nav>

            </div>
        </div>
    )
}

export default Navbar