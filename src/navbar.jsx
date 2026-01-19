//since the navbar is another component on the website we need a seperate file for it
import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (

<nav className="navbar">
  {/* Navbar content will go here */}
  <div>
    <a href='navbar-left'>
        About Me
    </a>
    
  </div>
</nav>
);
};

export default Navbar;