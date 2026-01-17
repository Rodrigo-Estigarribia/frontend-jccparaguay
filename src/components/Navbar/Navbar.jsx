import { Link } from "react-router-dom";
import { useState } from "react";
import Icons from '../../utils/icons';
import './Navbar.css';

function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <>
        
            <nav className="navbar">

                <button className="btn-menu" onClick={() => setMenuOpen(true)}>
                    <Icons.menuOpen/>
                </button>

                <div className="logo">
                    <Link to="/">
                        <img src="/images/logo.png" alt="LOGO" />
                    </Link>
                </div>

                <div className="search">
                    <input type="text" placeholder="Buscar productos..." />
                    <button className="btn-search">
                        <Icons.lupa/>
                    </button>
                </div>

                <ul className="nav-links">
                    <li className="carrito">
                        <Link to="/carrito"><Icons.carrito/></Link>
                    </li>

                    <li className="perfil">
                        <Link to="/perfil"><Icons.perfil1/></Link>
                    </li>
                </ul>
            </nav>

            {/* Orcurece el fondo cuando se abre el menu */}
            {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)}></div>}

            {/*Menu desplegable para mobile*/}
            <aside className= {`menu ${menuOpen ? 'open' : ''}`}>
                <Link to="/" onClick={() => setMenuOpen(false)}>Inicio</Link>
                <Link to="/" onClick={() => setMenuOpen(false)}>Autos</Link>
                <Link to="/" onClick={() => setMenuOpen(false)}>ATV</Link>
                <Link to="/" onClick={() => setMenuOpen(false)}>UTV</Link>
            </aside>

        </>
        
    );
}

export default Navbar;