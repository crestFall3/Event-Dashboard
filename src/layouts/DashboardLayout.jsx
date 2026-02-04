import { Outlet } from "react-router-dom";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import TopBar from '../components/TopBar';
import "./dashboardLayout.css";

export default function DashboardLayout() {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    const toggleSidebar = () => {
        setSidebarOpen(!sidebarOpen);
    };

    return (
        <div className="dashboard-layout">
            <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />
            <div className="dashboard-main">
                <TopBar toggleSidebar={toggleSidebar} />
                <main className="dashboard-content">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
