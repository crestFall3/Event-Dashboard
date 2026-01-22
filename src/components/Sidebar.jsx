import { NavLink } from 'react-router-dom';
import "./sidebar.css";

export default function Sidebar() {
    return (
        <aside className="sidebar">
            <div className='sidebar-logo'>
                EventDash
            </div>

            <nav className="sidebar-nav">
                <NavLink to="/" end className="sidebar-link">
                    Dashboard
                </NavLink>

                <NavLink to="/events" className="sidebar-link">
                    Events
                </NavLink>

                <NavLink to="/payments" className="sidebar-link">
                    Payments
                </NavLink>
                
                <NavLink to="/profile" className="sidebar-link">
                    Profile
                </NavLink>
            </nav>
        </aside>
    )
}