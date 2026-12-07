import React from "react";

const Header = () => {
  return (
    <header className="site-header">
      <nav className="navbar">
        <div className="nav-logo">
          <a href="#home">
            <img
              src="https://res.cloudinary.com/dsiktr6hj/image/upload/v1796446252/logo_cphr4c.png"
              alt="logo"
              height="120px"
            />
          </a>
        </div>
        <ul className="nav-links" id="nav-links-list">
          <li>
            <a href="#home" className="active">
              Home
            </a>
          </li>
          <li>
            <a href="#services-offer">Services &amp; Offer</a>
          </li>
          <li>
            <a href="#about">About</a>
          </li>
          <li>
            <a href="#projects">Projects</a>
          </li>
          <li>
            <a href="#games">Games</a>
          </li>
          <li>
            <a href="#hobbies">Hobbies</a>
          </li>
          <li>
            <a href="#youtube">Videos</a>
          </li>
          <li>
            <a href="#contact">Contact</a>
          </li>
        </ul>
        <button
          className="menu-icon"
          id="menu-icon"
          aria-label="Toggle navigation menu"
          aria-expanded="false"
          aria-controls="nav-links-list"
        >
          <i className="fas fa-bars" />
        </button>
      </nav>
    </header>
  );
};

export default Header;
