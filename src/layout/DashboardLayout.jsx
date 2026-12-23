import { useState } from "react";
import { Outlet } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import Navbar from "../components/layout/Navbar";
import "../style/dashboardLayout.css";

function DashboardLayout() {
    const [showSidebar, setShowSidebar] = useState(false);

    return (
        <div className="dashboard-layout">
            <Sidebar
                show={showSidebar}
                onHide={() => setShowSidebar(false)}
            />

            <div className="dashboard-main">
                <Navbar
                    onMenuClick={() => setShowSidebar(true)}
                />

                <main className="p-3 p-lg-4">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}

export default DashboardLayout;