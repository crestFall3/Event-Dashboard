import { useNavigate, NavLink } from 'react-router-dom';
import "./topbar.css";

export default function TopBar({ toggleSidebar }) {
    const navigate = useNavigate();
    const userProfile = JSON.parse(localStorage.getItem('userProfile')) || { name: 'User' };

    const handleLogout = () => {
        localStorage.removeItem("auth");
        localStorage.removeItem("userProfile");
        navigate("/login", { replace: true });
    };

    return (
        <header className="topbar">
            <div className="topbar-left">
                <button onClick={toggleSidebar} className="sidebar-toggle">☰</button>
                <h2>Event Dashboard</h2>
            </div>
            <div className="topbar-right">
                <NavLink to="/profile" className="user-name">{userProfile.name}</NavLink>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
        </header>
    )
}
