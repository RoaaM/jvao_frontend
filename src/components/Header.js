import React from "react";
import { Link } from "react-router-dom";
import icUser from '../images/icUser.png';
import icLogin from '../images/icLogin.png';
import icAboutUs from '../images/icAboutUs.png';

export default function Header() {
    return (
        <div className="header-content">
            <div className="header-links">
                <Link to="/aboutus" className="header-link">
                    <img src={icAboutUs} alt="About Us" className="header-icon" />
                    <span>About Us</span>
                </Link>

                <Link to="/login" className="header-link">
                    <img src={icLogin} alt="Login" className="header-icon" />
                    <span>Login</span>
                </Link>
            </div>

            <div className="user-section">
                <img src={icUser} alt="User Profile" className="user-icon" />
            </div>
        </div>
    );
}
