import { Navigate, Route, Routes } from "react-router-dom"
import Login from "../pages/Login"
import Register from "../pages/Register"
import Dashboard from "../pages/Dashboard"
import PublicRoutes from "./PublicRoutes"
import ProtectedRoutes from "./ProtectedRoutes"
import DashboardLayout from "../layout/DashboardLayout"
import Task from "../pages/Task"

function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Navigate to="/dashboard" replace />} />

            <Route element={<PublicRoutes />}>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />
            </Route>


            <Route element={<ProtectedRoutes />}>
                <Route element={<DashboardLayout />}>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/task" element={<Task />} />
                </Route>
            </Route>

        </Routes>
    )
}

export default AppRoutes