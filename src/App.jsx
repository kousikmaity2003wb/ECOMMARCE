import { useEffect, useState } from 'react'
import{BrowserRouter,Routes,Route} from 'react-router-dom'
import Home from './pages/Home'
import Product from './pages/Product'
import About from './pages/About'
import Contact from './pages/Contact'
import Card from './pages/Card'
import Navbar from './components/Navbar'
import Login from './pages/Login'
import Signup from './pages/Signup'
import axios from 'axios'



const App = () => {
  const [location, setLocation] = useState()
  const [openDropdown, setOpenDropdown] = useState(false)
  
  const getLocation = async () => {
    navigator.geolocation.getCurrentPosition(async pos => {
      const { latitude, longitude } = pos.coords
      // console.log(latitude, longitude);

      const url = `https://nominatim.openstreetmap.org/reverse?lat=${latitude}&lon=${longitude}&format=json`
      try {
        const location = await axios.get(url)
        const exactLocation = location.data.address
        setLocation(exactLocation)
        setOpenDropdown(false)
        // console.log(exactLocation);

      } catch (error) {
        console.log(error);

      }

    })
  }

  useEffect(() => {
    getLocation()
  }, [])
  return (
    <BrowserRouter>
    <Navbar location={location} getLocation={getLocation} openDropdown={openDropdown} setOpenDropdown={setOpenDropdown} />
    <Routes>
      <Route path='/'element={<Home/>}></Route>
      <Route path='/Product'element={<Product/>}></Route>
      <Route path='/About'element={<About/>}></Route>
      <Route path='/Contact'element={<Contact/>}></Route>
      <Route path='/Card'element={<Card/>}></Route>
      <Route path='/Login' element={<Login />} />
      <Route path='/Signup' element={<Signup />} />
    </Routes>
    </BrowserRouter>
  )
}

export default App