import { Navigate, Outlet } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'

function ProtectedRoutes() {
    let { token } = useAuth()
    return token ? <Outlet /> : <Navigate to="/login" replace />
}

export default ProtectedRoutes