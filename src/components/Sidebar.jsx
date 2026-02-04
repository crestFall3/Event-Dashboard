import { NavLink } from 'react-router-dom';
import "./sidebar.css";

export default function Sidebar({ isOpen, toggleSidebar }) {
    return (
        <>
            <div 
                className={`sidebar-overlay ${isOpen ? 'open' : ''}`} 
                onClick={toggleSidebar}
            />
            <aside className={`sidebar ${isOpen ? 'sidebar-open' : ''}`}>
                <div className='sidebar-header'>
                    <div className='sidebar-logo'>
                        EventDash
                    </div>
                    <button onClick={toggleSidebar} className="sidebar-close">✕</button>
                </div>

                <nav className="sidebar-nav">
                    <NavLink to="/" end className="sidebar-link" onClick={() => window.innerWidth < 768 && toggleSidebar()}>
                        Dashboard
                    </NavLink>

                    <NavLink to="/events" className="sidebar-link" onClick={() => window.innerWidth < 768 && toggleSidebar()}>
                        Events
                    </NavLink>

                    <NavLink to="/payments" className="sidebar-link" onClick={() => window.innerWidth < 768 && toggleSidebar()}>
                        Payments
                    </NavLink>

                    <NavLink to="/profile" className="sidebar-link" onClick={() => window.innerWidth < 768 && toggleSidebar()}>
                        Profile
                    </NavLink>
                </nav>
            </aside>
        </>
    )
}
