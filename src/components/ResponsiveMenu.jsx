import { FaUserCircle } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'

const ResponsiveMenu = ({ openNav, setOpenNav }) => {
    const { user, signOut } = useAuth()
    const navigate = useNavigate()
    const handleSignOut = () => {
        signOut()
        setOpenNav(false)
        navigate('/', { replace: true })
    }
    return (
        <div className={`${openNav ? "left-0" : "-left-[100%]"} fixed bottom-0 top-0 z-20 flex h-screen w-[75%] flex-col justify-between bg-white px-8 pb-6 pt-16 text-black md:hidden rounded-r-xl shadow-md transition-all`}>
            <div>
                <div className='flex items-center justify-start gap-3'>
                    <FaUserCircle size={50} />
                    <div>
                        <h1>Welcome to Zaptro</h1>
                        <div className='flex gap-3 text-sm text-slate-500'>
                            {user ? <button onClick={handleSignOut}>Log out</button> : <>
                                <Link to='/login' onClick={() => setOpenNav(false)}>Login</Link>
                                <Link to='/signup' onClick={() => setOpenNav(false)}>Sign up</Link>
                            </>}
                        </div>
                    </div>
                </div>
                <nav className='mt-12'>
                    <ul className='flex flex-col gap-7 text-2xl font-semibold'>
                        <Link to={'/'} onClick={()=>setOpenNav(false)} className="cursor-pointer"><li>Home</li></Link>
                        <Link to={"/products"} onClick={()=>setOpenNav(false)} className="cursor-pointer"><li>Products</li></Link>
                        <Link to={"/about"} onClick={()=>setOpenNav(false)} className="cursor-pointer"><li>About</li></Link>
                        <Link to={"/contact"} onClick={()=>setOpenNav(false)} className="cursor-pointer"><li>Contact</li></Link>
                    </ul>
                </nav>
            </div>
        </div>
    )
}

export default ResponsiveMenu
