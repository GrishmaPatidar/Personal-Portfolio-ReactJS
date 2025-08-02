import React from 'react';
import '../App.css'; // assuming you're using CSS

const Header = () => (
  <header className="header">
    <div className="header-container">
      <div className="header-left">
        <h1>Grishma</h1>
      </div>
      <nav className="header-right">
        <ul>
          <li><a href="#about-me">About Me</a></li>
          <li><a href="#education">Education</a></li>
           <li><a href="#experience">Professional Experience</a></li> 
          <li><a href="#projects">Projects</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#contact-me">Contact</a></li>
        </ul>
      </nav>
    </div>
  </header>
);

export default Header;
