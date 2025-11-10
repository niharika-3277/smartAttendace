import React from "react";
import { Link } from "react-router-dom";
import { FaClipboardCheck, FaBookReader } from "react-icons/fa";
import "./StudentDashboard.css";
import { CgProfile } from "react-icons/cg";
import img from '../assets/logo.png';
import { useState } from "react";
import { FaBars } from "react-icons/fa6";

export default function StudentDashboard() {
  const handleLogout = () => {
    const confirmLogout = window.confirm("Are you sure you want to log out?");
    if (confirmLogout) {
      localStorage.removeItem("access_token");
      localStorage.removeItem("refresh_token");
         localStorage.removeItem('user');
      localStorage.removeItem('role');
      window.location.href = "/";
    }
  };

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <div className="student-dashboard">
      {/* Navbar */}
      {/* <nav className="admin-navbar">
        <div className="nav-left">
          <h2 className="nav-logo">
            <img src={img} alt="Logo" className="logo-image" width={80} height={50} />
            My Attendence</h2>
        </div>
        <div className="nav-right">
          <Link to="/auth/profile" className="nav-btn">
            <CgProfile size={28} />Profile
          </Link>
          <button onClick={handleLogout} className="nav-btn logout">
            Logout
          </button>
        </div>
      </nav> */}
        <nav className="admin-navbar">
        <div className="nav-left">
          <h2 className="nav-logo">
            <img
              src={img}
              alt="Logo"
              className="logo-image"
              width={80}
              height={50}
            />
            My Attendance
          </h2>
        </div>

        {/* Hamburger only visible on mobile */}
        <div className="hamburger" onClick={toggleMenu}>
          <FaBars size={25} />
        </div>

        <div className={`nav-right ${menuOpen ? "open" : ""}`}>
          <Link to="/auth/profile" className="nav-btn">
            <CgProfile size={28} /> Profile
          </Link>
          <button onClick={handleLogout} className="nav-btn logout">
            Logout
          </button>
        </div>
      </nav>

      <h1 className="student-title">Welcome, Student 👩‍🎓</h1>

      <div className="student-links">
        <Link to="/student/GiveAttendence" className="student-card">
          <FaClipboardCheck className="student-icon" />
          <span>Give Attendance</span>
        </Link>

        <Link to="/student/AttendenceRecords" className="student-card">
          <FaBookReader className="student-icon" />
          <span>Attendance Records</span>
        </Link>
      </div>
    </div>
  );
}
