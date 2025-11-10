
//before css🥹🥹🥹🥹🥹🥹💋💋💋💋💋😍😍😍😍😍😍
// import React, { useEffect, useState } from "react";
// import api from "../auth/api";

// export default function ShowAttendance({ newAttendance }) {
//   const [records, setRecords] = useState([]);
//   const [loading, setLoading] = useState(true);

//   const fetchRecords = async () => {
//     try {
//       setLoading(true);
//       const res = await api.get("attendance/");
//       setRecords(res.data);
//       setLoading(false);
//     } catch (err) {
//       console.error("Error fetching attendance:", err);
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     fetchRecords();
//   }, []);

//   // ✅ Append new attendance immediately
//   useEffect(() => {
//     if (newAttendance) {
//       setRecords((prev) => [newAttendance, ...prev]);
//     }
//   }, [newAttendance]);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>📋 Student Attendance Records</h2>
//       <button
//         onClick={fetchRecords}
//         style={{ padding: "5px 10px", marginBottom: "15px", cursor: "pointer" }}
//       >
//         🔄 Refresh
//       </button>

//       {loading ? (
//         <p>Loading attendance records...</p>
//       ) : records.length === 0 ? (
//         <p>No attendance records found.</p>
//       ) : (
//         <table
//           border="1"
//           cellPadding="10"
//           style={{ borderCollapse: "collapse", width: "100%" }}
//         >
//           <thead>
//             <tr style={{ background: "#f4f4f4" }}>
//               <th>Name</th>
//               <th>Student ID</th>
//               <th>Email</th>
//               <th>Course</th>
//               <th>Clock In</th>
//               <th>Clock Out</th>
//               <th>Date</th>
//             </tr>
//           </thead>
//           <tbody>
//             {records.map((rec, idx) => (
//               <tr key={idx}>
//                 <td>{rec.name}</td>
//                 <td>{rec.student_id}</td>
//                 <td>{rec.email}</td>
//                 <td>{rec.course}</td>
//                 <td>{rec.clock_in ? new Date(rec.clock_in).toLocaleTimeString() : "-"}</td>
//                 <td>{rec.clock_out ? new Date(rec.clock_out).toLocaleTimeString() : "-"}</td>
//                 <td>{rec.date}</td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       )}
//     </div>
//   );
// }

import React, { useEffect, useState } from "react";
import api from "../auth/api";
import './ShowAttendance.css';
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import img from '../assets/logo.png';
import { FaBars } from "react-icons/fa";


export default function ShowAttendance({ newAttendance }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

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


  const fetchRecords = async () => {
    try {
      setLoading(true);
      const res = await api.get("attendance/");
      setRecords(res.data);
      setLoading(false);
    } catch (err) {
      console.error("Error fetching attendance:", err);
      setLoading(false);
    }
  };

  useEffect(() => { fetchRecords(); }, []);

  useEffect(() => {
    if (newAttendance) setRecords((prev) => [newAttendance, ...prev]);
  }, [newAttendance]);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <div className="addstudents-page">
      {/* Navbar */}
      {/* <nav className="admin-navbar">
        <div className="nav-left">
          <h2 className="nav-logo">
            <img src={img} alt="Logo" className="logo-image" width={80} height={50} />
            My Attendence</h2>
        </div>
        <div className="nav-right">
          <Link to="/auth/profile" className="nav-btn">
            <CgProfile size={28}/>Profile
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


      <div className="addstudents-card">

        <h1 className="addstudents-title">📋 Student Attendance Records</h1>
        <div>
          <FaArrowLeft size={26} onClick={() => navigate(-1)} className='me-3 mb-3' />

          <button className="btn btn-primary mb-3" style={{ width: "180px" }} onClick={fetchRecords}>
            🔄 Refresh
          </button>
        </div>

        <table className="students-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Student ID</th>
              <th>Email</th>
              <th>Course</th>
              <th>Clock In</th>
              <th>Clock Out</th>
              <th>Date</th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center" }}>Loading...</td>
              </tr>
            ) : records.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: "center" }}>No records found</td>
              </tr>
            ) : (
              records.map((rec, idx) => (
                <tr key={idx}>
                  <td>{rec.name}</td>
                  <td>{rec.student_id}</td>
                  <td className="email ">{rec.email}</td>
                  <td>{rec.course}</td>
                  <td>{rec.clock_in ? new Date(rec.clock_in).toLocaleTimeString() : "-"}</td>
                  <td>{rec.clock_out ? new Date(rec.clock_out).toLocaleTimeString() : "-"}</td>
                  <td>{new Date(rec.date).toLocaleDateString('en-GB')}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}
