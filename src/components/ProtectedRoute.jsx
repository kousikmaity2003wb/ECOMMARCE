import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

const ProtectedRoute = ({children}) => {
    const { user } = useAuth()
    const location = useLocation()
    
  return (
    <div>
      {user ? children : <Navigate to='/login' replace state={{ from: location }} />}
    </div>
  )
}

export default ProtectedRoute
