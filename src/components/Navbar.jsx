import React from 'react'
import { NavLink } from 'react-router-dom'
import { useSelector } from 'react-redux'
import SessionCountdown from './SessionCountdown'
import "./Navbar.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";


const Navbar = () => {
    const state = useSelector(state => state.handleCart)
    return (
     <div className="sticky-top">
<nav className="navbar navbar-expand-lg navbar-light py-3 c-nav1">
  <div className="container">

    {/* =========================
        LOGO
    ========================= */}
    <NavLink className="navbar-brand p-0 m-0" to="/">
      <div className="c-nav-img">
        <img
          src="./assets/logo.png"
          alt="Logo"
          className="logo-home"
        />

        <img
          src="./assets/name.png"
          alt="name"
          className="logo"
        />
      </div>
    </NavLink>


    {/* =========================
        MOBILE TIMER
    ========================= */}
    <div className="mobile-timer">
      <SessionCountdown />
    </div>


    {/* =========================
        MOBILE TOGGLE
    ========================= */}
    <button
      className="navbar-toggler"
      type="button"
      data-bs-toggle="collapse"
      data-bs-target="#mainNavbar"
      aria-controls="mainNavbar"
      aria-expanded="false"
      aria-label="Toggle navigation"
    >
      <span className="navbar-toggler-icon"></span>
    </button>


    {/* =========================
        DESKTOP / DROPDOWN CONTENT
    ========================= */}
    <div
      className="collapse navbar-collapse"
      id="mainNavbar"
    >

      {/* SEARCH */}
      <div className="search">
        <input
          type="text"
          className="search__input"
          placeholder="Type your text"
        />

        <button className="search__button px-0">
        <i class="bi bi-search search__icon px-0"></i>
        </button>
      </div>


      {/* RIGHT SIDE */}
      <div className="desktop-right">

        {/* ACCOUNT + CART */}
        <div className="account-links">

          <a href="#">My account</a>

          <span>|</span>

          <a href="#">CART</a>

          <span>
            <i className="bi bi-0-square-fill"></i>
          </span>

        </div>

        {/* DESKTOP TIMER */}
        <div className="desktop-timer">
          <SessionCountdown />
        </div>

      </div>

    </div>

  </div>
</nav>


        
           <nav className="navbar navbar-expand-lg navbar-light bg-light py-3 c-nav2">
            <div className="container">
                <NavLink className="navbar-brand fw-bold fs-4 px-2" to="/"> React Ecommerce</NavLink>

<div className="">
  <SessionCountdown />
</div>

                <button className="navbar-toggler mx-2" type="button" data-toggle="collapse" data-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                    <span className="navbar-toggler-icon"></span>
                </button>

                <div className="collapse navbar-collapse" id="navbarSupportedContent">
                    <ul className="navbar-nav m-auto my-2 text-center">
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/">Home </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/product">Products</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/about">About</NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink className="nav-link" to="/contact">Contact</NavLink>
                        </li>
                    </ul>
                    <div className="buttons text-center">
                        <NavLink to="/login" className="btn btn-outline-dark m-2"><i className="fa fa-sign-in-alt mr-1"></i> Login</NavLink>
                        <NavLink to="/register" className="btn btn-outline-dark m-2"><i className="fa fa-user-plus mr-1"></i> Register</NavLink>
                        <NavLink to="/cart" className="btn btn-outline-dark m-2"><i className="fa fa-cart-shopping mr-1"></i> Cart ({state.length}) </NavLink>
                    </div>
                </div>


            </div>
        </nav>
     </div>
    )
}

export default Navbar