import { Link, NavLink } from "react-router-dom";
import { UserCheck, PlusCircle, Home } from "lucide-react";


export default function Navbar() {

    return (
        <nav className="navbar">
            <div className="nav-container">
                <Link to="/" className="brand">
                    <UserCheck size={32} />
                    <h2>NRI University Library- Faculty Portal</h2>
                </Link>
                <div className="nav-links">
                    <NavLink to="/" className={({ isActive }) =>
                        `nav-link ${isActive ? 'active' : ''}`}
                        title="Home">
                        <Home size={20} />

                    </NavLink>
                    <NavLink to="/add" className={({ isActive }) =>
                        `nav-link ${isActive ? 'active' : ''}`}
                        title="Add Faculty">
                        <PlusCircle size={20} />

                    </NavLink>
                </div>
            </div>
        </nav>
    )
}

