import React, { useEffect, useState } from 'react';
import './Navbar.css';
import logo from '../../assets/logo.png';
import { Link } from 'react-router-dom';
import menu_icon from '../../assets/menu-icon.png';

const Navbar = () => {
  const [stickymenu, setStickymenu] = useState(false);
  const [mobilemenu, setMobilemenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      window.scrollY > 700 ? setStickymenu(true) : setStickymenu(false);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const togglemenu = () => {
    setMobilemenu(!mobilemenu);
  };

  return (
    <nav className={`navbar ${stickymenu ? 'dark-nev' : ''}`}>
      <img src={logo} alt="logo" className="logo" />

      {/* Mobile Menu Icon */}
      <img
        src={menu_icon}
        alt="menu"
        className="menu-icon"
        onClick={togglemenu}
      />

      <ul className={mobilemenu ? 'mobile-menu' : 'hide-mobile-menu'}>
        <li><Link to='/program'>Program</Link></li>
        <li><Link to='/about us'>About Us</Link></li>
        <li><Link to='/campus'>Campus</Link></li>
        <li><Link to='/testimonials'>Testimonials</Link></li>
        <li><button className='btn'><Link to='/contact'>Contact Us</Link></button></li>
      </ul>
    </nav>
  );
};

export default Navbar;
