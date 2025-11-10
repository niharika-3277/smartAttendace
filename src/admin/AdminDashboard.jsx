//before adding navbar😁😁😁😁😁😁😅😅😬😬😬😬
// import React from "react";
// import { Link } from "react-router-dom";
// import { FaClipboardCheck, FaUserPlus, FaChartBar } from "react-icons/fa";
// import "./AdminDashboard.css";

// export default function AdminDashboard() {
//   return (

//     <div className="admin-dashboard">
//       <h1 className="admin-title">Welcome, Admin 👋</h1>

//       <div className="admin-links">
//         <Link to="/admin/TakeRecords" className="admin-card">
//           <FaClipboardCheck className="admin-icon" />
//           <span>Take Records</span>
//         </Link>

//         <Link to="/admin/AddStudents" className="admin-card">
//           <FaUserPlus className="admin-icon" />
//           <span>Add Students</span>
//         </Link>

//         <Link to="/admin/ShowAttendence" className="admin-card">
//           <FaChartBar className="admin-icon" />
//           <span>Show Attendance</span>
//         </Link>
//       </div>
//     </div>
//   );
// }
import React from "react";
import { Link } from "react-router-dom";
import { FaClipboardCheck, FaUserPlus, FaChartBar } from "react-icons/fa";
import { CgProfile } from "react-icons/cg";
import img from '../assets/logo.png';
import "./AdminDashboard.css";
import { useState } from "react";
import { FaBars } from "react-icons/fa6";

export default function AdminDashboard() {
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
    <div className="admin-dashboard">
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


      {/* Dashboard Body */}<br /><br /><br /><br /><br /><br />
      <h1 className="admin-title">Welcome, Admin 👋</h1>

      <div className="admin-links">
        <Link to="/admin/TakeRecords" className="admin-card">
          <FaClipboardCheck className="admin-icon" />
          <span>Take Records</span>
        </Link>

        <Link to="/admin/AddStudents" className="admin-card">
          <FaUserPlus className="admin-icon" />
          <span>Add Students</span>
        </Link>

        <Link to="/admin/ShowAttendence" className="admin-card">
          <FaChartBar className="admin-icon" />
          <span>Show Attendance</span>
        </Link>
      </div>
    </div>
  );
}
