// import React from 'react'

// function AttendenceRecords() {
//   return (
//     <div>AttendenceRecords</div>
//   )
// }

// export default AttendenceRecords
//for date format changes📅📅📅📅📅📅📅📅📅📅📅📅📅💘💘💘💘💘💘
// import React, { useEffect, useState } from 'react';
// import './AttendanceRecords.css';
// import api from '../auth/api'; // 👈 same axios instance you already use

// export default function AttendanceRecords() {
//   const [records, setRecords] = useState([]);
//   const [filter, setFilter] = useState('');
//   const [loading, setLoading] = useState(true);

//   // ✅ Fetch attendance for logged-in student
//   useEffect(() => {
//     const fetchAttendance = async () => {
//       try {
//         const response = await api.get('/attendance/');
//         setRecords(response.data);
//       } catch (error) {
//         console.error('Error fetching attendance:', error);
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchAttendance();
//   }, []);

//   // ✅ Filter logic
//   const filteredRecords = records.filter((record) =>
//     record.course.toLowerCase().includes(filter.toLowerCase()) ||
//     record.name.toLowerCase().includes(filter.toLowerCase()) ||
//     record.date.includes(filter)
//   );

//   return (
//     <div className="attendance-page">
//       <div className="attendance-card">
//         <h2>My Attendance Records</h2>

//         {/* Filter input */}
//         <div className="filter-section">
//           <input
//             type="text"
//             placeholder="Filter by course, name, or date..."
//             value={filter}
//             onChange={(e) => setFilter(e.target.value)}
//           />
//         </div>

//         {loading ? (
//           <p className="loading-text">Loading attendance records...</p>
//         ) : (
//           <table className="attendance-table">
//             <thead>
//               <tr>
//                 <th>Date</th>
//                 <th>Course</th>
//                 <th>Clock In</th>
//                 <th>Clock Out</th>
//                 <th>Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredRecords.length > 0 ? (
//                 filteredRecords.map((record, index) => (
//                   <tr key={index}>
//                     <td>{new Date(record.date).toLocaleDateString('en-GB')}</td>
//                     <td>{record.course}</td>
//                     <td>
//                       {record.clock_in
//                         ? new Date(record.clock_in).toLocaleTimeString()
//                         : '-'}
//                     </td>
//                     <td>
//                       {record.clock_out
//                         ? new Date(record.clock_out).toLocaleTimeString()
//                         : '-'}
//                     </td>
//                     <td
//                       className={
//                         record.clock_in && record.clock_out
//                           ? 'status-present'
//                           : record.clock_in
//                           ? 'status-half'
//                           : 'status-absent'
//                       }
//                     >
//                       {record.clock_in && record.clock_out
//                         ? 'Present'
//                         : record.clock_in
//                         ? 'Half Day'
//                         : 'Absent'}
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan="5" style={{ textAlign: 'center' }}>
//                     No records found
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         )}
//       </div>
//     </div>
//   );
// }
import React, { useEffect, useState } from 'react';
import './AttendanceRecords.css';
import api from '../auth/api'; // 👈 axios instance
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import img from '../assets/logo.png';
import { Link } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { FaBars } from 'react-icons/fa6';


export default function AttendanceRecords() {
  const [records, setRecords] = useState([]);
  const [filter, setFilter] = useState('');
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


  // ✅ Fetch attendance for logged-in student
  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const response = await api.get('/attendance/');
        setRecords(response.data);
      } catch (error) {
        console.error('Error fetching attendance:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchAttendance();
  }, []);
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  // ✅ Filter logic (supports DD-MM-YYYY)
  const filteredRecords = records.filter((record) => {
    const formattedDate = new Date(record.date)
      .toLocaleDateString('en-GB') // DD/MM/YYYY
      .replaceAll('/', '-'); // convert to DD-MM-YYYY

    return (
      record.course.toLowerCase().includes(filter.toLowerCase()) ||
      record.name.toLowerCase().includes(filter.toLowerCase()) ||
      formattedDate.includes(filter)
    );
  });

  return (
    <div className="attendance-page">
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


      <div className="attendance-card">

        <h2 className="attendance-title">📋My Attendance Records</h2>
        <FaArrowLeft size={26} onClick={() => navigate(-1)} className='me-3 mb-0 arrow' />


        <div className="filter-section">
          <input
            type="text"
            placeholder="🔍Filter by course, name, or date (DD-MM-YYYY)..."
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
          />
        </div>

        {loading ? (
          <p className="loading-text">Loading attendance records...</p>
        ) : (
          <table className="attendance-table">
            <thead>
              <tr>
                <th>Date</th>
                <th>Course</th>
                <th>Clock In</th>
                <th>Clock Out</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record, index) => (
                  <tr key={index}>
                    <td>{new Date(record.date).toLocaleDateString('en-GB')}</td>
                    <td>{record.course}</td>
                    <td>
                      {record.clock_in
                        ? new Date(record.clock_in).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        : '-'}
                    </td>
                    <td>
                      {record.clock_out
                        ? new Date(record.clock_out).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                        : '-'}
                    </td>
                    <td
                      className={
                        record.clock_in && record.clock_out
                          ? 'status-present'
                          : record.clock_in
                            ? 'status-half'
                            : 'status-absent'
                      }
                    >
                      {record.clock_in && record.clock_out
                        ? 'Present'
                        : record.clock_in
                          ? 'Half Day'
                          : 'Absent'}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" style={{ textAlign: 'center' }}>No records found</td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
