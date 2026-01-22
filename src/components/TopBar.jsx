import { useNavigate } from 'react-router-dom';
import "./topbar.css";

export default function TopBar() {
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
                <h2>Event Dashboard</h2>
            </div>
            <div className="topbar-right">
                <span className="user-name">{userProfile.name}</span>
                <button onClick={handleLogout} className="logout-btn">Logout</button>
            </div>
        </header>
    )
}
