// import React from 'react'
// import { Link } from 'react-router-dom';
// import { CgProfile } from "react-icons/cg";
// import img from '../assets/logo.png';
// import { FaArrowLeft } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import './profile.css';
// import api from './api';
// import { useEffect, useState } from 'react';


// function Profile() {


//     const user = JSON.parse(localStorage.getItem('user')) || {};
//     const role = localStorage.getItem('role') || '';
//     useEffect(() => {
//         fetch("profile/", {
//             headers: {
//                 Authorization: `Bearer ${localStorage.getItem("access_token")}`
//             }
//         })
//             .then(res => res.json())
//             .then(data => {
//                 setUser(data.data);
//                 setRole(data.role);
//             });
//     }, []);


//     const handleLogout = () => {
//         const confirmLogout = window.confirm("Are you sure you want to log out?");
//         if (confirmLogout) {
//             localStorage.removeItem("access_token");
//             localStorage.removeItem("refresh_token");
//             localStorage.removeItem('user');
//             localStorage.removeItem('role');
//             window.location.href = "/";
//         }
//     };
//     const navigate = useNavigate();
//     const handleEditProfile = async (updatedData) => {
//         const response = await fetch("profile/update/", {
//             method: "PUT",
//             headers: {
//                 "Content-Type": "application/json",
//                 Authorization: `Bearer ${localStorage.getItem("access_token")}`,
//             },
//             body: JSON.stringify(updatedData),
//         });
//         const data = await response.json();
//         alert(data.message || "Update failed");
//     };

//     const handleChangePassword = async (old_password, new_password) => {
//         const response = await fetch("profile/change-password/", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//                 Authorization: `Bearer ${localStorage.getItem("access_token")}`,
//             },
//             body: JSON.stringify({ old_password, new_password }),
//         });
//         const data = await response.json();
//         alert(data.message || data.error);
//     };

//     return (
//         <>
//             <nav className="admin-navbar">
//                 <div className="nav-left">
//                     <h2 className="nav-logo">
//                         <img src={img} alt="Logo" className="logo-image" width={80} height={50} />
//                         My Attendence</h2>
//                 </div>
//                 <div className="nav-right">
//                     <Link to="/auth/profile" className="nav-btn">
//                         <CgProfile size={28} />Profile
//                     </Link>
//                     <button onClick={handleLogout} className="nav-btn logout">
//                         Logout
//                     </button>
//                 </div>
//             </nav>
//             {role === 'admin' ? (
//                 <div className="profile-page">
//                     <div className="profile-card">
//                         <div className="profile-header">
//                             <FaArrowLeft size={30} className="back-icon" onClick={() => navigate(-1)} />
//                             <h1 className="profile-title">👩🏻‍🏫 Admin Profile</h1>
//                         </div>
//                         <div className="profile-details">
//                             <div className="profile-row">
//                                 <label>Name:</label>
//                                 <span>{user.name}</span>
//                             </div>
//                             <div className="profile-row">
//                                 <label>Email:</label>
//                                 <span>{user.email}</span>
//                             </div>
//                             <div className="profile-row">
//                                 <label>Phone:</label>
//                                 <span>{user.phone_no}</span>
//                             </div>
//                             <div className="profile-row">
//                                 <label>Role:</label>
//                                 <span>{user.role}</span>
//                             </div>
//                         </div>
//                         <div className="profile-footer">
//                             <button className="btn btn-primary" onClick={() => alert("Edit Profile coming soon!")}>
//                                 Edit Profile
//                             </button>
//                         </div>

//                     </div>
//                 </div>
//             ) : (
//                 <div className="profile-page">
//                     <div className="profile-card">
//                         <div className="profile-header">
//                             <FaArrowLeft size={30} className="back-icon" onClick={() => navigate(-1)} />
//                             <h1 className="profile-title">👩🏻‍🎓 Student Profile</h1>
//                         </div>
//                         <div className="profile-details">
//                             <div className="profile-row">
//                                 <label>Name:</label>
//                                 <span>{user.name}</span>
//                             </div>
//                             <div className="profile-row">
//                                 <label>Email:</label>
//                                 <span>{user.email}</span>
//                             </div>
//                             <div className="profile-row">
//                                 <label>Phone:</label>
//                                 <span>{user.phone_no}</span>
//                             </div>
//                             <div className="profile-row">
//                                 <label>Role:</label>
//                                 <span>{user.role}</span>
//                             </div>
//                         </div>
//                         <div className="profile-footer">
//                             <button className="btn btn-primary" onClick={() => alert("Edit Profile coming soon!")}>
//                                 Edit Profile
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}


//         </>
//     )
// }

// export default Profile

// import React, { useState, useEffect } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { CgProfile } from "react-icons/cg";
// import { FaArrowLeft } from "react-icons/fa";
// import img from "../assets/logo.png";
// import "./profile.css";
// import api from "./api";

// function Profile() {
//     // ✅ Define state variables
//     const [user, setUser] = useState(() => {
//     return JSON.parse(localStorage.getItem("user")) || {};
//   });
//     const [role, setRole] = useState(localStorage.getItem("role") || "");

//     const navigate = useNavigate();

//     // ✅ Fetch profile details
//     useEffect(() => {
//         fetch("profile/", {
//             headers: {
//                 Authorization: `Bearer ${localStorage.getItem("access_token")}`,
//             },
//         })
//             .then((res) => res.json())
//             .then((data) => {
//                 console.log("PROFILE RESPONSE:", data); // 👈 Add this

//                 setUser(data.data);
//                 setRole(data.role);
//             })
//             .catch((err) => console.error("Error fetching profile:", err));
//     }, []);

//     // ✅ Logout confirmation
//     const handleLogout = () => {
//         const confirmLogout = window.confirm("Are you sure you want to log out?");
//         if (confirmLogout) {
//             localStorage.removeItem("access_token");
//             localStorage.removeItem("refresh_token");
//             localStorage.removeItem("user");
//             localStorage.removeItem("role");
//             window.location.href = "/";
//         }
//     };

//     // ✅ Update profile
//     const handleEditProfile = async (updatedData) => {
//         const response = await fetch("profile/update/", {
//             method: "PUT",
//             headers: {
//                 "Content-Type": "application/json",
//                 Authorization: `Bearer ${localStorage.getItem("access_token")}`,
//             },
//             body: JSON.stringify(updatedData),
//         });
//         const data = await response.json();
//         alert(data.message || "Update failed");
//     };

//     // ✅ Change password
//     const handleChangePassword = async (old_password, new_password) => {
//         const response = await fetch("profile/change-password/", {
//             method: "POST",
//             headers: {
//                 "Content-Type": "application/json",
//                 Authorization: `Bearer ${localStorage.getItem("access_token")}`,
//             },
//             body: JSON.stringify({ old_password, new_password }),
//         });
//         const data = await response.json();
//         alert(data.message || data.error);
//     };

//     return (
//         <>
//             <nav className="admin-navbar">
//                 <div className="nav-left">
//                     <h2 className="nav-logo">
//                         <img src={img} alt="Logo" className="logo-image" width={80} height={50} />
//                         My Attendance
//                     </h2>
//                 </div>
//                 <div className="nav-right">
//                     <Link to="/auth/profile" className="nav-btn">
//                         <CgProfile size={28} /> Profile
//                     </Link>
//                     <button onClick={handleLogout} className="nav-btn logout">
//                         Logout
//                     </button>
//                 </div>
//             </nav>

//             {/* ✅ Conditional rendering based on role */}
//             <div className="profile-page">
//                 <div className="profile-card">
//                     <div className="profile-header">
//                         <FaArrowLeft size={30} className="back-icon" onClick={() => navigate(-1)} />
//                         <h1 className="profile-title">
//                             {role === "admin" ? "👩🏻‍🏫 Admin Profile" : "👩🏻‍🎓 Student Profile"}
//                         </h1>
//                     </div>

//                     <div className="profile-details">
//                         <div className="profile-row">
//                             <label>Name:</label>
//                             <span>{user.name || user.first_name || "N/A"}</span>
//                         </div>
//                         <div className="profile-row">
//                             <label>Email:</label>
//                             <span>{user.email || "N/A"}</span>
//                         </div>
//                         {role === "student" && (
//                             <>
//                                 <div className="profile-row">
//                                     <label>Phone:</label>
//                                     <span>{user.phone_no || "N/A"}</span>
//                                 </div>
//                                 <div className="profile-row">
//                                     <label>Course:</label>
//                                     <span>{user.course || "N/A"}</span>
//                                 </div>
//                             </>
//                         )}
//                     </div>

//                     <div className="profile-footer">
//                         <button className="btn btn-primary" onClick={() => alert("Edit Profile coming soon!")}>
//                             Edit Profile
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </>
//     );
// }

// export default Profile;
import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { FaArrowLeft } from "react-icons/fa";
import img from "../assets/logo.png";
import api from "./api";
import "./profile.css";

function Profile() {
    const [user, setUser] = useState({});
    const [role, setRole] = useState(localStorage.getItem("role") || "");
    const [showEditModal, setShowEditModal] = useState(false);
    const [showPasswordModal, setShowPasswordModal] = useState(false);
    const [formData, setFormData] = useState({});
    const [passwordData, setPasswordData] = useState({ old_password: "", new_password: "" });

    const navigate = useNavigate();

    // ✅ Fetch profile from backend
    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get("profile/");
                const data = res.data.data || res.data;
                setUser(data);
                localStorage.setItem("user", JSON.stringify(data));
            } catch (err) {
                console.error("Error fetching profile:", err);
            }
        };
        fetchProfile();
    }, []);

    // ✅ Logout
    const handleLogout = () => {
        if (window.confirm("Are you sure you want to log out?")) {
            localStorage.clear();
            window.location.href = "/";
        }
    };

    // ✅ Open Edit Modal with existing data
    const openEditModal = () => {
        setFormData({
            username: user.name || user.username || "",
            email: user.email || "",
            phone_no: user.phone_no || "",
        });
        setShowEditModal(true);
    };

    // ✅ Save Profile Changes → PUT /profile/update/
    const handleEditProfile = async (e) => {
        e.preventDefault();
        try {
            const response = await api.put("profile/update/", formData);
            if (response.status === 200) {
                alert("Profile updated successfully ✅");
                setUser({ ...user, ...formData });
                setShowEditModal(false);
            }
        } catch (error) {
            console.error("Update failed:", error);
            alert("Failed to update profile ❌");
        }
    };

    // ✅ Change Password → POST /profile/change-password/
    const handleChangePassword = async (e) => {
        e.preventDefault();
        setPasswordData("");
        
        try {
            const response = await api.post("profile/change-password/", passwordData);
            if (response.status === 200) {
                alert("Password changed successfully ✅");
                setPasswordData({ old_password: "", new_password: "" });
                setShowPasswordModal(false);
            }
        } catch (error) {
            console.error("Password change failed:", error);

            let errorMessage = "Password change failed ❌";

            if (error.response?.data) {
                const data = error.response.data;

                // Handle field-specific errors
                if (typeof data === "object") {
                    const messages = Object.values(data)
                        .flat()
                        .join("\n");
                    errorMessage = messages || errorMessage;
                } else if (typeof data === "string") {
                    errorMessage = data;
                }
            }

            alert(errorMessage);
        }

    };

    return (
        <>
            {/* Navbar */}
            <nav className="admin-navbar">
                <div className="nav-left">
                    <h2 className="nav-logo">
                        <img src={img} alt="Logo" className="logo-image" width={80} height={50} />
                        My Attendance
                    </h2>
                </div>
                <div className="nav-right">
                    <Link to="/auth/profile" className="nav-btn">
                        <CgProfile size={28} /> Profile
                    </Link>
                    <button onClick={handleLogout} className="nav-btn logout">
                        Logout
                    </button>
                </div>
            </nav>

            {/* Profile Card */}
            <div className="profile-page">
                <div className="profile-card">
                    <div className="profile-header">
                        <FaArrowLeft size={30} className="back-icon" onClick={() => navigate(-1)} />
                        <h1 className="profile-title">
                            {role === "admin" ? "👩🏻‍🏫 Admin Profile" : "👩🏻‍🎓 Student Profile"}
                        </h1>
                    </div>

                    <div className="profile-details">
                        <div className="profile-row">
                            <label>Name:</label>
                            <span>{user.name || user.username || "N/A"}</span>
                        </div>
                        <div className="profile-row">
                            <label>Email:</label>
                            <span>{user.email || "N/A"}</span>
                        </div>

                        {role === "student" && (
                            <>
                                <div className="profile-row">
                                    <label>Course:</label>
                                    <span>{user.course || "N/A"}</span>
                                </div>
                                <div className="profile-row">
                                    <label>Phone:</label>
                                    <span>{user.phone_no || "N/A"}</span>
                                </div>
                                <div className="profile-row">
                                    <label>Joining Date:</label>
                                    <span>{user.joining_date || "N/A"}</span>
                                </div>
                                <div className="profile-row">
                                    <label>Ending Date:</label>
                                    <span>{user.ending_date || "N/A"}</span>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Buttons */}
                    <div className="profile-footer">
                        <button className="btn btn-primary me-5" onClick={openEditModal}>
                            Edit Profile
                        </button>
                        <button className="btn btn-secondary" onClick={() => setShowPasswordModal(true)}>
                            Change Password
                        </button>
                    </div>
                </div>
            </div>
{/* ---------------- Edit Modal ---------------- */}
{showEditModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Edit Profile</h2>
      <form onSubmit={handleEditProfile}>
        <div className="floating-input-box">
          <input
            type="text"
            name="username"
            value={formData.username}
            onChange={(e) => setFormData({ ...formData, username: e.target.value })}
            required
          />
          <label className={formData.username ? "filled" : ""}>Username</label>
        </div>

        <div className="floating-input-box">
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
            required
          />
          <label className={formData.email ? "filled" : ""}>Email</label>
        </div>

        {role === "admin" && (
          <>
            <div className="floating-input-box">
              <input
                type="text"
                value={formData.first_name || ""}
                onChange={(e) => setFormData({ ...formData, first_name: e.target.value })}
              />
              <label className={formData.first_name ? "filled" : ""}>First Name</label>
            </div>

            <div className="floating-input-box">
              <input
                type="text"
                value={formData.last_name || ""}
                onChange={(e) => setFormData({ ...formData, last_name: e.target.value })}
              />
              <label className={formData.last_name ? "filled" : ""}>Last Name</label>
            </div>
          </>
        )}

        {role === "student" && (
          <div className="floating-input-box">
            <input
              type="text"
              name="phone_no"
              value={formData.phone_no}
              onChange={(e) => setFormData({ ...formData, phone_no: e.target.value })}
            />
            <label className={formData.phone_no ? "filled" : ""}>Phone Number</label>
          </div>
        )}

        <div className="modal-actions">
          <button type="submit" className="btn btn-primary me-5">Save</button>
          <button type="button" className="btn btn-danger" onClick={() => setShowEditModal(false)}>Cancel</button>
        </div>
      </form>
    </div>
  </div>
)}

{/* ---------------- Password Modal ---------------- */}
{showPasswordModal && (
  <div className="modal-overlay">
    <div className="modal-content">
      <h2>Change Password</h2>
      <form onSubmit={handleChangePassword}>
        <div className="floating-input-box">
          <input
            type="password"
            name="old_password"
            value={passwordData.old_password}
            onChange={(e) => setPasswordData({ ...passwordData, old_password: e.target.value })}
            required
          />
          <label className={passwordData.old_password ? "filled" : ""}>Old Password</label>
        </div>

        <div className="floating-input-box">
          <input
            type="password"
            name="new_password"
            value={passwordData.new_password}
            onChange={(e) => setPasswordData({ ...passwordData, new_password: e.target.value })}
            required
          />
          <label className={passwordData.new_password ? "filled" : ""}>New Password</label>
        </div>

        <div className="modal-actions">
          <button type="submit" className="btn btn-primary me-5">Update</button>
          <button type="button" className="btn btn-danger" onClick={() => setShowPasswordModal(false)}>Cancel</button>
        </div>
      </form>
    </div>
  </div>
)}
        </>
    );
}

export default Profile;
