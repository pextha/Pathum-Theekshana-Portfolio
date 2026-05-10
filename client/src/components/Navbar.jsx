import React from 'react';
import './Navbar.css';

const Navbar = () => {
    return (
        <nav className="navbar container">
            <div className="navbar-logo">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    {/* Abstract Wolf/Fox Head Shape */}
                    <path d="M12 2L4 7V17L12 22L20 17V7L12 2Z" fill="#111" />
                    <path d="M12 6L8 9V14L12 16L16 14V9L12 6Z" fill="#fff" />
                </svg>
            </div>

            <ul className="navbar-links">
                <li><a href="#about">About Me</a></li>
                <li><a href="#portfolio">Portfolio</a></li>
                <li><a href="#services">Services</a></li>
                <li><a href="#contact-form">Contact</a></li>
            </ul>

            <div className="navbar-action">
                <a href="#contact" className="btn-primary">Book a Call ↗</a>
            </div>
        </nav>
    );
};

export default Navbar;
