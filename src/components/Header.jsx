import { Link, NavLink } from "react-router-dom";
import { useState } from "react";
import CartWidget from "./CartWidget";
import { useAuth } from "../context/useAuth";

function Header() {
  const { user, logout } = useAuth();
  const [logoutError, setLogoutError] = useState("");

  async function handleLogout() {
    try {
      await logout();
    } catch (error) {
      setLogoutError(error.message);
    }
  }

  return (
    <header className="site-header">
      <nav className="navbar container" aria-label="Navegación principal">
        <Link className="navbar-brand" to="/">
          <span className="brand-mark" aria-hidden="true">T</span>
          <span>T de Tienda</span>
        </Link>
        <div className="nav-links">
          <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/productos">
            Productos
          </NavLink>
          {user ? (
            <>
              <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/admin">
                Gestión
              </NavLink>
              <button className="nav-link nav-button" onClick={handleLogout}>Salir</button>
            </>
          ) : (
            <NavLink className={({ isActive }) => `nav-link${isActive ? " active" : ""}`} to="/login">
              Ingresar
            </NavLink>
          )}
          <CartWidget />
        </div>
      </nav>
      {logoutError && <p className="container error-message" role="alert">{logoutError}</p>}
    </header>
  );
}

export default Header;
