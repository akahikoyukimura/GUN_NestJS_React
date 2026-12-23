import { NavLink, useNavigate } from "react-router-dom";
import SessionCountdown from "./SessionCountdown";
import "./Navbar.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import { useEffect, useRef, useState } from "react";
import { clearToken } from "../utils/authStorage";
import { useAuth } from "../contexts/AuthContext";
import { useTheme } from "../contexts/ThemeContext";
import { useSelector } from "react-redux";
const Navbar = () => {
  const navigate = useNavigate();
  const [accountOpen, setAccountOpen] = useState(false);
  const accountDropdownRef = useRef(null);
  const { logout } = useAuth();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        accountDropdownRef.current &&
        !accountDropdownRef.current.contains(event.target)
      ) {
        setAccountOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);
  const handleDisconnect = () => {
    logout();
    clearToken();
    setAccountOpen(false);
    navigate("/login");
  };

  const cart = useSelector((state) => state.handleCart);
  const totalItems = cart.reduce((total, product) => total + product.qty, 0);

  return (
    <div className="sticky-top c-color">
      {/* =====================================================
      MAIN NAVBAR
  ===================================================== */}
      <nav className="navbar navbar-expand-lg navbar-light py-3 c-nav1">
        <div className="container">
          {/* LOGO */}
          <NavLink className="navbar-brand p-0 m-0" to="/home">
            <div className="c-nav-img">
              <img
                src="/assets/logo.png"
                alt="Logo"
                className="logo-home mr-1"
              />

              <img src="/assets/name.png" alt="name" className="logo" />
            </div>
          </NavLink>

          {/* MOBILE TIMER */}
          <div className="mobile-timer">
            <SessionCountdown />
            <label className="switch">
              <input
                type="checkbox"
                checked={theme === "light" ? "checked" : ""}
                onChange={toggleTheme}
              />
              <span className="slider"></span>
            </label>
          </div>

          {/* ONE MOBILE TOGGLE */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#mainNavbar"
            aria-controls="mainNavbar"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <i className="bi bi-three-dots-vertical c-toggle-icon"></i>
          </button>

          {/* =================================================
          ONE SINGLE DROPDOWN
      ================================================= */}
          <div className="collapse navbar-collapse" id="mainNavbar">
            {/* =========================
            SEARCH
        ========================= */}
            <div className="search mr-2">
              <input
                type="text"
                className="search__input"
                placeholder="Type your text"
              />

              <button className="search__button px-0">
                <i className="bi bi-search search__icon px-0 mr-3"></i>
              </button>
            </div>

            {/* =========================
            ACCOUNT + CART
        ========================= */}
            <div className="desktop-right">
              <div className="account-links">
                {/* <a href="#">My account</a> */}
                <div className="account-dropdown" ref={accountDropdownRef}>
                  <button
                    type="button"
                    className="account-button"
                    onClick={() => setAccountOpen(!accountOpen)}
                  >
                    <i className="bi bi-person-fill c-icon mr-1"></i>
                    My account
                  </button>

                  {accountOpen && (
                    <div className="account-overlay">
                      <NavLink to="/profile">
                        <i className="bi bi-person"></i>
                        Profile
                      </NavLink>

                      <button type="button" onClick={handleDisconnect}>
                        <i className="bi bi-box-arrow-right"></i>
                        Disconnect
                      </button>
                    </div>
                  )}
                </div>

                <span className="mx-3">
                  <strong>|</strong>
                </span>

                <i className="bi bi-cart-fill mr-1"></i>

                <a href="/cart">Cart</a>

                <span>
                  <div className="circle">{totalItems}</div>
                </span>
              </div>

              {/* DESKTOP TIMER */}
              <div className="desktop-timer">
                <SessionCountdown />
                <label className="switch">
                  <input
                    type="checkbox"
                    checked={theme === "light" ? "checked" : ""}
                    onChange={toggleTheme}
                  />
                  <span className="slider"></span>
                </label>
              </div>
            </div>

            {/* =================================================
            MOBILE MENU
            This is inside the SAME dropdown
        ================================================= */}
            <ul className="mobile-menu">
              <li>
                <NavLink className="nav-link" to="/home">
                  HOME
                </NavLink>
              </li>

              <li>
                <NavLink className="nav-link" to="/product/guns">
                  FIREARMS
                </NavLink>
              </li>

              <li>
                <NavLink className="nav-link" to="/about">
                  AR15
                </NavLink>
              </li>

              <li>
                <NavLink className="nav-link" to="/product/accessories">
                  ACCESSORIES
                </NavLink>
              </li>

              <li>
                <NavLink className="nav-link" to="/product/parts">
                  GUNS PARTS
                </NavLink>
              </li>

              <li>
                <NavLink className="nav-link" to="/contact">
                  GALLERY
                </NavLink>
              </li>

              <li>
                <NavLink className="nav-link" to="/contact">
                  CONTACT
                </NavLink>
              </li>

              <li>
                <NavLink className="nav-link" to="/contact">
                  BLOG
                </NavLink>
              </li>

              <li>
                <NavLink className="nav-link c-link-dealer" to="/contact">
                  <i className="bi bi-geo-alt-fill mr-1 c-link-dealer"></i>
                  DEALER LOCATOR
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* =====================================================
      DESKTOP SECOND NAVBAR ONLY
      Completely hidden on mobile
  ===================================================== */}
      <nav className="navbar navbar-expand-lg py-1 c-nav2 desktop-navigation">
        <div className="container ">
          <div className="navbar-collapse">
            <ul className="navbar-nav m-auto text-center">
              <li className="nav-item">
                <NavLink className="nav-link" to="/home">
                  HOME
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/product/guns">
                  FIREARMS
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/about">
                  AR15
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/product/accesories">
                  ACCESSORIES
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/product/parts">
                  GUNS PARTS
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/contact">
                  GALLERY
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/contact">
                  CONTACT
                </NavLink>
              </li>

              <li className="nav-item">
                <NavLink className="nav-link" to="/contact">
                  BLOG
                </NavLink>
              </li>

              <li className="nav-item  c-link-dealer ">
                <NavLink className="nav-link dealer" to="/contact">
                  <i className="bi bi-geo-alt-fill mr-2"></i>
                  DEALER LOCATOR
                </NavLink>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
