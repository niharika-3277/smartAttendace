// import React from 'react'

// export default function AddStudents() {
//   const [users, setUsers] = React.useState([]);
//   const [showForm, setShowForm] = React.useState(false);
//   const [editingUser, setEditingUser] = React.useState(null); // null means adding new user
//   const API_BASE = process.env.REACT_APP_API_BASE;
//   const initialForm = {
//     name: "",
//     student_id: "",
//     email: "",
//     password: "",
//     confirm_password: "",
//     phone_no: "",
//     course: "",
//   };
//   React.useEffect(() => {
//     fetchUsers();
//   }, []);
//   async function fetchUsers() {
//     const [form, setForm] = React.useState({
//       name: "",
//       student_id: "",
//       email: "",
//       password: "",
//       confirm_password: "",
//       phone_no: "",
//       course: "",
//     });

//     function handleChange(e) {
//       const { name, value } = e.target;
//       setForm((prev) => ({ ...prev, [name]: value }));
//     }

//     function handleEdit(user) {
//       setEditingUser(user.id);
//       setForm({
//         name: user.name,
//         student_id: user.student_id,
//         email: user.email,
//         password: "",
//         confirm_password: "",
//         phone_no: user.phone_no,
//         course: user.course,
//       });
//     }

//     async function handleDelete(id) {
//       if (!window.confirm("Are you sure you want to delete this user?")) return;

//       try {
//         const res = await fetch(`${API_BASE}/api/add-student/${id}/`, {
//           method: "DELETE",
//         });

//         if (res.ok) {
//           alert("User deleted successfully");
//           fetchUsers(); // refresh table
//         } else {
//           const errData = await res.json();
//           alert(JSON.stringify(errData));
//         }
//       } catch (err) {
//         console.error(err);
//         alert("Unexpected error");
//       }
//     }



//   async function handleSubmit(e) {
//     e.preventDefault();
//     if (form.password !== form.confirm_password) {
//       alert("Passwords do not match");
//       return;
//     }
//     const payload = {
//       name: form.name,
//       student_id: form.student_id,
//       email: form.email,
//       phone_no: form.phone_no,
//       course: form.course,
//     };
//     if (form.password) {
//       payload.password = form.password;
//     }
//     try {
//       const res = await fetch(
//         `${API_BASE}/api/add-student/${editingUser ? editingUser + "/" : ""}`,
//         {
//           method: editingUser ? "PUT" : "POST",
//           headers: {  
//             "Content-Type": "application/json",
//           },
//           body: JSON.stringify(payload),
//         }
//       );    

//       if (res.ok) {
//         alert(`User ${editingUser ? "updated" : "added"} successfully`);
//         setShowForm(false);
//         setEditingUser(null);
//         setForm(initialForm);
//         fetchUsers(); // refresh table
//       } else {
//         const errData = await res.json();
//         alert(JSON.stringify(errData));
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Unexpected error");
//     }
//   }
// }
//     try {
//       const res = await fetch(`${API_BASE}/api/add-student/`);
//       const data = await res.json();
//       setUsers(data);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to fetch users");
//     }
//   }

//     return (
//       <>
//         <h1>Add Students</h1>
//         <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
//           <thead>
//             <tr>
//               <th>ID</th>
//               <th>name</th>
//               <th>student_id</th>
//               <th>Email</th>
//               <th>Phone no</th>
//               <th>Course</th>
//             </tr>
//           </thead>
//           <tbody>
//             {users.length === 0 ? (
//               <tr>
//                 <td colSpan={4}>No users yet</td>
//               </tr>
//             ) : (
//               users.map((u) => (
//                 <tr key={u.id}>
//                   <td>{u.id}</td>
//                   <td>{u.name}</td>
//                   <td>{u.student_id}</td>
//                   <td>{u.email}</td>
//                   <td>{u.phone_no}</td>
//                   <td>{u.course}</td>
//                   <td><button onClick={() => handleEdit(u)}>edit</button><button onClick={() => handleDelete(u.id)}>delete</button></td>
//                 </tr>
//               ))
//             )}
//           </tbody>
//         </table>
//         <button type='button' onClick={() => setShowForm(true)}>Add Student</button>
//         {showForm && (
//           <div style={{ marginTop: 20 }}>
//             <h2>{editingUser ? "Edit User" : "Add User"}</h2>
//             <form onSubmit={handleSubmit}>
//               <div>
//                 <label>
//                   Name:{" "}
//                   <input
//                     type="text"
//                     name="name"
//                     value={form.name}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>
//               </div>
//               <div>
//                 <label>
//                   Student ID:{" "}
//                   <input
//                     type="text"
//                     name="student_id"
//                     value={form.student_id}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>
//               </div>
//               <div>
//                 <label>
//                   Email:{" "}
//                   <input
//                     type="email"
//                     name="email"
//                     value={form.email}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>
//               </div>
//               <div>
//                 <label>
//                   Phone No:{" "}
//                   <input
//                     type="text"
//                     name="phone_no"
//                     value={form.phone_no}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>
//               </div>
//               <div>
//                 <label>
//                   Course:{" "}
//                   <input
//                     type="text"
//                     name="course"
//                     value={form.course}
//                     onChange={handleChange}
//                     required
//                   />
//                 </label>
//               </div>
//               <div>
//                 <label>
//                   Password:{" "}
//                   <input
//                     type="password"
//                     name="password"
//                     value={form.password}
//                     onChange={handleChange}
//                     required={!editingUser} // required if adding new user
//                   />
//                 </label>
//               </div>
//               <div>
//                 <label>
//                   Confirm Password:{" "}
//                   <input
//                     type="password"
//                     name="confirm_password"
//                     value={form.confirm_password}
//                     onChange={handleChange}
//                     required={!editingUser} // required if adding new user
//                   />
//                 </label>
//               </div>
//               <div style={{ marginTop: 10 }}>
//                 <button type="submit">{editingUser ? "Update" : "Add"}</button>
//                 <button type="button" onClick={() => { setShowForm(false); setEditingUser(null); setForm(initialForm); }} style={{ marginLeft: 10 }}>
//                   Cancel
//                 </button>
//               </div>
//             </form>
//           </div>
//         )}

//       </>
//     )
// //   }
// import React from 'react';

// export default function AddStudents() {
//   const API_BASE = process.env.REACT_APP_API_BASE;

//   const initialForm = {
//     name: "",
//     student_id: "",
//     email: "",
//     password: "",
//     confirm_password: "",
//     phone_no: "",
//     course: "",
//   };

//   const [users, setUsers] = React.useState([]);
//   const [form, setForm] = React.useState(initialForm);
//   const [showForm, setShowForm] = React.useState(false);
//   const [editingUser, setEditingUser] = React.useState(null);

//   // ✅ only one fetchUsers
//   const fetchUsers = React.useCallback(async () => {
//     try {
//       const res = await fetch(`${API_BASE}/api/add-student/`);
//       if (!res.ok) throw new Error("Failed to fetch");
//       const data = await res.json();
//       setUsers(data);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to fetch users");
//     }
//   }, [API_BASE]);

//   React.useEffect(() => {
//     fetchUsers();
//   }, [fetchUsers]); // ✅ no more warnings

//   function handleChange(e) {
//     const { name, value } = e.target;
//     setForm((prev) => ({ ...prev, [name]: value }));
//   }

//   function handleEdit(user) {
//     setEditingUser(user.id);
//     setForm({
//       name: user.name,
//       student_id: user.student_id,
//       email: user.email,
//       password: "",
//       confirm_password: "",
//       phone_no: user.phone_no,
//       course: user.course,
//     });
//     setShowForm(true);
//   }

//   async function handleDelete(id) {
//     if (!window.confirm("Are you sure you want to delete this user?")) return;
//     try {
//       const res = await fetch(`${API_BASE}/api/add-student/${id}/`, { method: "DELETE" });
//       if (res.ok) {
//         alert("User deleted successfully");
//         fetchUsers();
//       } else {
//         const errData = await res.json();
//         alert(JSON.stringify(errData));
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Unexpected error");
//     }
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     if (form.password !== form.confirm_password) {
//       alert("Passwords do not match");
//       return;
//     }

//     const payload = {
//       name: form.name,
//       student_id: form.student_id,
//       email: form.email,
//       phone_no: form.phone_no,
//       course: form.course,
//       password: form.password,
//       confirm_password: form.confirm_password, // ✅ add this
//     };
//     if (form.password) payload.password = form.password;

//     try {
//       const res = await fetch(
//         `${API_BASE}/api/add-student/${editingUser ? editingUser + "/" : ""}`,
//         {
//           method: editingUser ? "PUT" : "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         }
//       );

//       if (res.ok) {
//         alert(`User ${editingUser ? "updated" : "added"} successfully`);
//         setShowForm(false);
//         setEditingUser(null);
//         setForm(initialForm);
//         fetchUsers();
//       } else {
//         const errData = await res.json();
//         alert(JSON.stringify(errData));
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Unexpected error");
//     }
//   }

//   return (
//     <>
//       <h1>Add Students</h1>
//       <table border="1" cellPadding="8" style={{ borderCollapse: "collapse" }}>
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Student ID</th>
//             <th>Email</th>
//             <th>Phone No</th>
//             <th>Course</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.length === 0 ? (
//             <tr>
//               <td colSpan={7}>No users yet</td>
//             </tr>
//           ) : (
//             users.map((u) => (
//               <tr key={u.id}>
//                 <td>{u.id}</td>
//                 <td>{u.name}</td>
//                 <td>{u.student_id}</td>
//                 <td>{u.email}</td>
//                 <td>{u.phone_no}</td>
//                 <td>{u.course}</td>
//                 <td>
//                   <button onClick={() => handleEdit(u)}>Edit</button>
//                   <button onClick={() => handleDelete(u.id)}>Delete</button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>

//       <button type="button" onClick={() => setShowForm(true)}>Add Student</button>

//       {showForm && (
//         <div style={{ marginTop: 20 }}>
//           <h2>{editingUser ? "Edit User" : "Add User"}</h2>
//           <form onSubmit={handleSubmit}>
//             <div>
//               <label>Name: <input type="text" name="name" value={form.name} onChange={handleChange} required /></label>
//             </div>
//             <div>
//               <label>Student ID: <input type="text" name="student_id" value={form.student_id} onChange={handleChange} required /></label>
//             </div>
//             <div>
//               <label>Email: <input type="email" name="email" value={form.email} onChange={handleChange} required /></label>
//             </div>
//             <div>
//               <label>Phone No: <input type="text" name="phone_no" value={form.phone_no} onChange={handleChange} required /></label>
//             </div>
//             <div>
//               <label>Course: <input type="text" name="course" value={form.course} onChange={handleChange} required /></label>
//             </div>
//             <div>
//               <label>Password: <input type="password" name="password" value={form.password} onChange={handleChange} required={!editingUser} /></label>
//             </div>
//             <div>
//               <label>Confirm Password: <input type="password" name="confirm_password" value={form.confirm_password} onChange={handleChange} required={!editingUser} /></label>
//             </div>
//             <div style={{ marginTop: 10 }}>
//               <button type="submit">{editingUser ? "Update" : "Add"}</button>
//               <button type="button" onClick={() => { setShowForm(false); setEditingUser(null); setForm(initialForm); }} style={{ marginLeft: 10 }}>Cancel</button>
//             </div>
//           </form>
//         </div>
//       )}
//     </>
//   );
// // }

//this is before css🥹🥹🥹🥹🥹🥹🥹🥹🥹😍😍😍😍😍😍
// import React from 'react';
// import 'bootstrap/dist/css/bootstrap.min.css';

// export default function AddStudents() {
//   const API_BASE = process.env.REACT_APP_API_BASE;

//   const initialForm = {
//     username: "",
//     student_id: "",
//     email: "",
//     password: "",
//     confirm_password: "",
//     phone_no: "",
//     course: "",
//   };

//   const [users, setUsers] = React.useState([]);
//   const [form, setForm] = React.useState(initialForm);
//   const [editingUser, setEditingUser] = React.useState(null);
//   const [showModal, setShowModal] = React.useState(false);

//   const fetchUsers = React.useCallback(async () => {
//     try {
//       const res = await fetch(`${API_BASE}/api/add-student/`);
//       if (!res.ok) throw new Error("Failed to fetch");
//       const data = await res.json();
//       setUsers(data);
//     } catch (err) {
//       console.error(err);
//       alert("Failed to fetch users");
//     }
//   }, [API_BASE]);

//   React.useEffect(() => {
//     fetchUsers();
//   }, [fetchUsers]);

//   function handleChange(e) {
//     const { name, value } = e.target;
//     setForm(prev => ({ ...prev, [name]: value }));
//   }

//   function openModal(user = null) {
//     if (user) {
//       setEditingUser(user.id);
//       setForm({
//         username: user.username,
//         student_id: user.student_id,
//         email: user.email,
//         password: "",
//         confirm_password: "",
//         phone_no: user.phone_no,
//         course: user.course,
//       });
//     } else {
//       setEditingUser(null);
//       setForm(initialForm); // ✅ Reset the form every time
//     }
//     setShowModal(true);
//   }
//   function closeModal() {
//     setShowModal(false);
//     setForm(initialForm); // ✅ Reset form
//     setEditingUser(null);
//   }

//   async function handleDelete(id) {
//     if (!window.confirm("Are you sure you want to delete this user?")) return;
//     try {
//       const res = await fetch(`${API_BASE}/api/add-student/${id}/`, { method: "DELETE" });
//       if (res.ok) fetchUsers();
//       else alert("Failed to delete");
//     } catch (err) {
//       console.error(err);
//       alert("Unexpected error");
//     }
//   }

//   async function handleSubmit(e) {
//     e.preventDefault();
//     const password = form.password.trim();
//     const confirmPassword = form.confirm_password.trim();
//     // Only check passwords if adding new OR user entered something
//     if ((!editingUser || form.password) && form.password !== form.confirm_password) {
//       alert("Passwords do not match");
//       return;
//     }

//     const payload = {
//       username: form.username.trim(),
//       student_id: form.student_id.trim(),
//       email: form.email.trim(),
//       phone_no: form.phone_no.trim(),
//       course: form.course.trim(),


//     };
//     // ✅ Include password fields if adding or if user typed a new password
//     if (password) {
//       payload.password = password;
//       payload.confirm_password = confirmPassword;  // <--- MUST include confirm_password
//     }

//     try {
//       const res = await fetch(
//         `${API_BASE}/api/add-student/${editingUser ? editingUser + "/" : ""}`,
//         {
//           method: editingUser ? "PUT" : "POST",
//           headers: { "Content-Type": "application/json" },
//           body: JSON.stringify(payload),
//         }
//       );

//       if (res.ok) {
//         setShowModal(false);
//         fetchUsers();
//       } else {
//         const errData = await res.json();
//         // ✅ Show alert for all backend validation errors
//         let messages = [];
//         for (const key in errData) {
//           // If the error is an array (DRF default), join it
//           const msg = Array.isArray(errData[key]) ? errData[key].join(", ") : errData[key];
//           messages.push(`${key}: ${msg}`);
//         }
//         alert(messages.join("\n"));
//       }
//     } catch (err) {
//       console.error(err);
//       alert("Unexpected error");
//     }
//   }

//   return (
//     <div className="container mt-4">
//       <h1>Students</h1>
//       <button className="btn btn-primary mb-3" onClick={() => openModal()}>Add Student</button>

//       <table className="table table-bordered table-striped">
//         <thead>
//           <tr>
//             <th>ID</th>
//             <th>Name</th>
//             <th>Student ID</th>
//             <th>Email</th>
//             <th>Phone No</th>
//             <th>Course</th>
//             <th>Actions</th>
//           </tr>
//         </thead>
//         <tbody>
//           {users.length === 0 ? (
//             <tr>
//               <td colSpan={7}>No students found</td>
//             </tr>
//           ) : (
//             users.map(u => (
//               <tr key={u.id}>
//                 <td>{u.id}</td>
//                 <td>{u.username}</td>
//                 <td>{u.student_id}</td>
//                 <td>{u.email}</td>
//                 <td>{u.phone_no}</td>
//                 <td>{u.course}</td>
//                 <td>
//                   <button className="btn btn-sm btn-warning me-2" onClick={() => openModal(u)}>Edit</button>
//                   <button className="btn btn-sm btn-danger" onClick={() => handleDelete(u.id)}>Delete</button>
//                 </td>
//               </tr>
//             ))
//           )}
//         </tbody>
//       </table>

//       {/* Bootstrap Modal */}
//       {showModal && (
//         <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
//           <div className="modal-dialog">
//             <div className="modal-content">
//               <form onSubmit={handleSubmit}>
//                 <div className="modal-header">
//                   <h5 className="modal-title">{editingUser ? "Edit Student" : "Add Student"}</h5>
//                   <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
//                 </div>
//                 <div className="modal-body">
//                   <div className="mb-3">
//                     <label className="form-label">Name</label>
//                     <input type="text" className="form-control" name="username" value={form.username} onChange={handleChange} style={{ color: "black" }} required />
//                   </div>
//                   <div className="mb-3">
//                     <label className="form-label">Student ID</label>
//                     <input type="text" className="form-control" name="student_id" value={form.student_id} onChange={handleChange} required />
//                   </div>
//                   <div className="mb-3">
//                     <label className="form-label">Email</label>
//                     <input type="email" className="form-control" name="email" value={form.email} onChange={handleChange} required />
//                   </div>
//                   <div className="mb-3">
//                     <label className="form-label">Phone No</label>
//                     <input type="text" className="form-control" name="phone_no" value={form.phone_no} onChange={handleChange} required />
//                   </div>
//                   <div className="mb-3">
//                     <label className="form-label">Course</label>
//                     <input type="text" className="form-control" name="course" value={form.course} onChange={handleChange} required />
//                   </div>
//                   {/* Show password fields ONLY when adding a new student */}
//                   {!editingUser && (
//                     <>
//                       <div className="mb-3">
//                         <label className="form-label">Password</label>
//                         <input
//                           type="password"
//                           className="form-control"
//                           name="password"
//                           value={form.password}
//                           onChange={handleChange}
//                           required
//                         />
//                       </div>
//                       <div className="mb-3">
//                         <label className="form-label">Confirm Password</label>
//                         <input
//                           type="password"
//                           className="form-control"
//                           name="confirm_password"
//                           value={form.confirm_password}
//                           onChange={handleChange}
//                           required
//                         />
//                       </div>
//                     </>
//                   )}

//                 </div>
//                 <div className="modal-footer">
//                   <button type="submit" className="btn btn-primary">{editingUser ? "Update" : "Add"}</button>
//                   <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }
import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './AddStudents.css';
import { FaArrowLeft } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";
import { Link } from 'react-router-dom';
import { CgProfile } from "react-icons/cg";
import img from '../assets/logo.png';
import { FaRegCalendarAlt } from "react-icons/fa";
import { useState } from 'react';
import { FaBars } from 'react-icons/fa';

export default function AddStudents() {
  const API_BASE = process.env.REACT_APP_API_BASE;

  const initialForm = {
    username: "",
    student_id: "",
    email: "",
    password: "",
    confirm_password: "",
    phone_no: "",
    course: "",
  };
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

  const [users, setUsers] = React.useState([]);
  const [form, setForm] = React.useState(initialForm);
  const [editingUser, setEditingUser] = React.useState(null);
  const [showModal, setShowModal] = React.useState(false);
  const joiningRef = React.useRef(null);
  const endingRef = React.useRef(null);
  const fetchUsers = React.useCallback(async () => {
    try {
      const res = await fetch(`${API_BASE}/api/add-student/`);
      if (!res.ok) throw new Error("Failed to fetch");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      console.error(err);
      alert("Failed to fetch users");
    }
  }, [API_BASE]);

  React.useEffect(() => { fetchUsers(); }, [fetchUsers]);

  function handleChange(e) {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  }

  function openModal(user = null) {
    if (user) {
      setEditingUser(user.id);
      setForm({
        username: user.username,
        student_id: user.student_id,
        email: user.email,
        password: "",
        confirm_password: "",
        phone_no: user.phone_no,
        course: user.course,
        joining_date: user.joining_date,
        ending_date: user.ending_date,
      });
    } else {
      setEditingUser(null);
      setForm(initialForm);
    }
    setShowModal(true);
  }

  function closeModal() {
    setShowModal(false);
    setForm(initialForm);
    setEditingUser(null);
  }

  async function handleDelete(id) {
    if (!window.confirm("Are you sure you want to delete this user?")) return;
    try {
      const res = await fetch(`${API_BASE}/api/add-student/${id}/`, { method: "DELETE" });
      if (res.ok) fetchUsers();
      else alert("Failed to delete");
    } catch (err) {
      console.error(err);
      alert("Unexpected error");
    }
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const password = form.password.trim();
    const confirmPassword = form.confirm_password.trim();

    if ((!editingUser || form.password) && password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    const payload = {
      username: form.username.trim(),
      student_id: form.student_id.trim(),
      email: form.email.trim(),
      phone_no: form.phone_no.trim(),
      course: form.course.trim(),
      joining_date: form.joining_date,
      ending_date: form.ending_date,
    };
    if (password) {
      payload.password = password;
      payload.confirm_password = confirmPassword;
    }

    try {
      const res = await fetch(
        `${API_BASE}/api/add-student/${editingUser ? editingUser + "/" : ""}`,
        {
          method: editingUser ? "PUT" : "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        }
      );

      if (res.ok) { setShowModal(false); fetchUsers(); }
      else {
        const errData = await res.json();
        let messages = [];
        for (const key in errData) {
          const msg = Array.isArray(errData[key]) ? errData[key].join(", ") : errData[key];
          messages.push(`${key}: ${msg}`);
        }
        alert(messages.join("\n"));
      }
    } catch (err) { console.error(err); alert("Unexpected error"); }
  }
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
            <CgProfile size={28} />Profile
          </Link>
          <button onClick={handleLogout} className="nav-btn logout">
            Logout
          </button>
        </div>
      </nav> */}

      {/* <nav className="admin-navbar">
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

        <div className="hamburger"  onClick={toggleMenu}>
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


      {/* Back Button */}

      <div className={`addstudents-card ${showModal ? "modal-open" : ""}`}>

        <h1 className="addstudents-title" >🎓Add Students</h1>
        {/* <button className="btn btn-primary mb-3" onClick={() => openModal()}>Add Student</button> */}

        <div className="add-btn-container">
          <div  >
            <FaArrowLeft size={26} onClick={() => navigate(-1)} className='me-3 mb-3 arrow' />

            <button className="btn btn-primary mb-3" onClick={() => openModal()}>
              Add Student
            </button>
          </div>
        </div>
        <table className="students-table">
          <thead>
            <tr>
              <th>S.NO</th>
              <th>Name</th>
              <th>Student ID</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Course</th>
              <th>Joining Date</th>
              <th>Ending Date</th>
              <th>Actions</th>

            </tr>
          </thead>
          <tbody>
            {users.length === 0 ? (
              <tr>
                <td colSpan={7}>No students found</td>
              </tr>
            ) : (
              users.map((u, index) => (
                <tr key={u.id}>
                  <td>{index + 1}</td>
                  <td>{u.username}</td>
                  <td>{u.student_id}</td>
                  <td>{u.email}</td>
                  <td>{u.phone_no}</td>
                  <td>{u.course}</td>
                  <td>{u.joining_date ? new Date(u.joining_date).toLocaleDateString('en-GB').replace(/\//g, '-') : '-'}</td>
                  <td>{u.ending_date ? new Date(u.ending_date).toLocaleDateString('en-GB').replace(/\//g, '-') : '-'}</td>
                  <td>
                    <div className="table-action-buttons">
                      <button className="btn btn-primary" onClick={() => openModal(u)}>Edit</button>
                      <button className="btn btn-secondary me-1" onClick={() => handleDelete(u.id)}>Delete</button>
                    </div>
                  </td>


                </tr>
              ))
            )}
          </tbody>
        </table>

        {showModal && (
          <div className="modal show d-block" tabIndex="-1" style={{ backgroundColor: "rgba(0,0,0,0.5)" }}>
            <div className="modal-dialog">
              <div className="modal-content">
                <form onSubmit={handleSubmit}>
                  <div className="modal-header">
                    <h5 className="modal-title" style={{ fontSize: '32px' }}>{editingUser ? "Edit Student" : "Add Student"}</h5>
                    <button type="button" className="btn-close" onClick={closeModal}></button>
                  </div>
                  <div className="modal-body">
                    {['username', 'student_id', 'email', 'phone_no', 'course'].map(field => (
                      <div className="floating-input-box" key={field}>
                        <input type={field === 'email' ? 'email' : 'text'}
                          className="floating-input"
                          name={field}
                          value={form[field]}
                          onChange={handleChange}
                          required />
                        <label className={form[field] ? "filled" : ""}>{field.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</label>
                      </div>
                    ))}
                    <div className="floating-input-box date-box">
                      <input
                        ref={joiningRef}
                        type="date"
                        className="floating-input"
                        name="joining_date"
                        value={form.joining_date}
                        onChange={handleChange}
                        required
                      />
                      <label className={form.joining_date ? "filled" : ""}>Joining Date</label>
                      <FaRegCalendarAlt
                        className="calendar-icon"
                        onClick={() => joiningRef.current?.showPicker()}
                      />
                    </div>

                    <div className="floating-input-box date-box">
                      <input
                        ref={endingRef}
                        type="date"
                        className="floating-input"
                        name="ending_date"
                        value={form.ending_date}
                        onChange={handleChange}
                      />
                      <label className={form.ending_date ? "filled" : ""}>Ending Date</label>
                      <FaRegCalendarAlt
                        className="calendar-icon"
                        onClick={() => endingRef.current?.showPicker()}
                      />
                    </div>

                    {!editingUser && ['password', 'confirm_password'].map(field => (
                      <div className="floating-input-box" key={field}>
                        <input type="password"
                          className="floating-input"
                          name={field}
                          value={form[field]}
                          onChange={handleChange}
                          required />
                        <label className={form[field] ? "filled" : ""}>{field.replace('_', ' ').replace(/\b\w/g, l => l.toUpperCase())}</label>
                      </div>
                    ))}
                  </div>




                  <div className="modal-footer">
                    <button type="submit" className="btn btn-primary me-4">{editingUser ? "Update" : "Add"}</button>
                    <button type="button" className="btn btn-secondary me-4" onClick={closeModal}>Cancel</button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
