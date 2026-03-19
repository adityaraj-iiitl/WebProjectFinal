import React from "react";
import "./Navbar.css";
import logo from "./assets/image.png";

const Navbar = () => {
  return (
    <header className="navbar">
      
      {/* LEFT */}
      <div className="nav-left">
        <button className="nav-btn">
          <i className="fa-solid fa-circle-left"></i>
        </button>
        <button className="nav-btn">
          <i className="fa-solid fa-circle-right"></i>
        </button>

        <img src={logo} alt="logo" className="logo" />
        <span className="brand">JOB HUNT PRO</span>
      </div>

      {/* CENTER */}
      <div className="nav-center">
        <a href="#">Dashboard</a>
        <a href="#">Resources</a>
        <a href="#">Analytics</a>
        <a href="#">New Application</a>
        <a href="#">About</a>
      </div>

      {/* RIGHT */}
      <div className="nav-right">
        
        {/* Search */}
        <div className="search-box">
          <input type="text" placeholder="Search" />
          <button className="mic-btn">
            <i className="fa-solid fa-microphone"></i>
          </button>
        </div>

        {/* Profile */}
        <div className="profile">
          <i className="fa-solid fa-user"></i>
        </div>

      </div>

    </header>
  );
};

export default Navbar;