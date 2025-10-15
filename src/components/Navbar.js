import React from "react";
import { Link, useLocation } from "react-router-dom";
import '../styles/layout.css';
import logo from '../images/logo.png';
import icHomePage from '../images/icHomePage.png';
import icObjectives from '../images/icObjectives.png';
import icService from '../images/icService.png';
import icAnswers from '../images/icAnswers.png';
import icRenko from '../images/icRenko.png';
import icSearch from '../images/icSearch.png';
import icLegal from '../images/icLegal.png';
import map from '../images/maps-and-flags.png';

export default function Navbar({ onClose }) {
    const location = useLocation();

    const menuItems = [
        {
            title: 'Home',
            icon: icHomePage,
            to: '/',
            iconStyle: { width: '48px', marginLeft: '-9px', marginRight: '5px' }
        },
        {
            title: 'Objectives',
            icon: icObjectives,
            to: '/objectives',
            iconStyle: { width: "35px", height: "35px", marginLeft: "-3px" }
        },
        {
            title: 'Our Products',
            icon: icService,
            to: null,
            subItems: [
                { title: "Data", icon: icRenko, to: "/data" },
                { title: "Services", icon: icSearch, to: "/services" },
                { title: "Scripts", icon: icLegal, to: "/scripts" }
            ]
        },
        {
            title: 'FAQS',
            icon: icAnswers,
            to: '/faqs'
        },
        {
            title: 'Our Visitors',
            icon: map,
            to: '/myvistors'
        }
    ];

    const isActive = (path) => {
        return location.pathname === path;
    };

    const NavbarItem = ({ item, level = 0 }) => {
        const [isOpen, setIsOpen] = React.useState(false);
        
        const handleClick = () => {
            if (item.to && onClose) {
                onClose();
            }
            if (item.subItems) {
                setIsOpen(!isOpen);
            }
        };

        const itemClass = level === 0 ? 'nav-item' : 'submenu-item';
        const linkClass = level === 0 ? 'nav-link' : 'submenu-link';
        const activeClass = isActive(item.to) ? 'active' : '';

        if (item.subItems) {
            return (
                <div className={itemClass}>
                    <div 
                        className={`${linkClass} ${activeClass}`}
                        onClick={handleClick}
                        style={{ cursor: 'pointer' }}
                    >
                        <img 
                            src={item.icon} 
                            alt={item.title} 
                            className="nav-icon" 
                            style={item.iconStyle || {}}
                        />
                        <span className="nav-text">{item.title}</span>
                    </div>
                    {isOpen && (
                        <div className="submenu">
                            {item.subItems.map((subItem, index) => (
                                <NavbarItem key={index} item={subItem} level={1} />
                            ))}
                        </div>
                    )}
                </div>
            );
        }

        return (
            <div className={itemClass}>
                <Link 
                    to={item.to} 
                    className={`${linkClass} ${activeClass}`}
                    onClick={handleClick}
                >
                    <img 
                        src={item.icon} 
                        alt={item.title} 
                        className="nav-icon" 
                        style={item.iconStyle || {}}
                    />
                    <span className="nav-text">{item.title}</span>
                </Link>
            </div>
        );
    };

    return (
        <div className="sidebar-content">
            <div className="logo-section">
                <img src={logo} alt="JVAO Logo" className="logo" />
                <div className="logo-text">JVAO</div>
            </div>
            
            <nav className="nav-menu">
                {menuItems.map((item, index) => (
                    <NavbarItem key={index} item={item} />
                ))}
            </nav>
        </div>
    );
}
