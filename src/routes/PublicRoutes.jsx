import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function PublicRoutes() {
    let { token } = useAuth()

    return token ? <Navigate to="/dashboard" replace /> : <Outlet /> 
}

export default PublicRoutes