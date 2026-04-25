import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
    return (
        <nav className="navbar">
            <Link className="logo" to="/">Zenith Bonsai</Link>
            <div className="nav-links">
                <NavLink to="/filosofia" className={({ isActive }) => isActive ? 'active' : ''}>Filosofía</NavLink>
                <NavLink to="/galeria" className={({ isActive }) => isActive ? 'active' : ''}>Galería</NavLink>
                <NavLink to="/reservas" className={({ isActive }) => isActive ? 'active' : ''}>Reservas</NavLink>
            </div>
        </nav>
    );
};

export default Navbar;
