// // import React, { useEffect, useState, useRef } from "react";
// // import { Html5Qrcode } from "html5-qrcode";
// // import api from "../auth/api";

// // export default function TakeAttendance() {
// //   const [data, setData] = useState(null);
// //   const scannerRef = useRef(null);
// //   const startedRef = useRef(false);

// //   useEffect(() => {
// //     if (startedRef.current) return;
// //     startedRef.current = true;

// //     const html5QrCode = new Html5Qrcode("reader");
// //     scannerRef.current = html5QrCode;

// //     html5QrCode
// //       .start(
// //         { facingMode: "environment" },
// //         { fps: 10, qrbox: { width: 250, height: 250 } },
// //         async (decodedText) => {
// //           try {
// //             const qrData = JSON.parse(decodedText); // QR must be JSON

// //             const res = await api.post("record-attendance/", {
// //               name: qrData.username,
// //               student_id: qrData.student_id,
// //               email: qrData.email,
// //               course: qrData.course,
// //             });

// //             setData(res.data.record);

// //             if (html5QrCode.isScanning) await html5QrCode.stop();
// //           } catch (err) {
// //             console.error("Error processing QR:", err);
// //           }
// //         },
// //         (errorMessage) => console.log("QR Error:", errorMessage)
// //       )
// //       .catch((err) => console.log("Start error:", err));

// //     return () => {
// //       if (html5QrCode.isScanning) html5QrCode.stop().catch(() => {});
// //     };
// //   }, []);

// //   return (
// //     <div style={{ padding: "20px" }}>
// //       <h2>📷 Take Attendance</h2>

// //       {/* QR Scanner */}
// //       <div
// //         id="reader"
// //         style={{ width: "300px", height: "300px", border: "2px solid black" }}
// //       ></div>

// //       {/* Preview scanned data */}
// //       {data && (
// //         <div style={{ marginTop: "20px" }}>
// //           <p><b>Name:</b> {data.name}</p>
// //           <p><b>Student ID:</b> {data.student_id}</p>
// //           <p><b>Email:</b> {data.email}</p>
// //           <p><b>Course:</b> {data.course}</p>
// //           <p><b>Clock In:</b> {data.clock_in ? new Date(data.clock_in).toLocaleTimeString() : "-"}</p>
// //           <p><b>Clock Out:</b> {data.clock_out ? new Date(data.clock_out).toLocaleTimeString() : "-"}</p>
// //           <p><b>Date:</b> {data.date}</p>
// //         </div>
// //       )}
// //     </div>
// //   );
// // }
// import React, { useEffect, useState, useRef } from "react";
// import { Html5Qrcode } from "html5-qrcode";
// import api from "../auth/api";

// export default function TakeAttendance() {
//   const [data, setData] = useState(null);
//   const scannerRef = useRef(null);
//   const startedRef = useRef(false);

//   useEffect(() => {
//     if (startedRef.current) return;
//     startedRef.current = true;

//     const html5QrCode = new Html5Qrcode("reader");
//     scannerRef.current = html5QrCode;

//     html5QrCode
//       .start(
//         { facingMode: "environment" },
//         { fps: 10, qrbox: { width: 250, height: 250 } },
//         async (decodedText) => {
//           try {
//             const qrData = JSON.parse(decodedText); // QR must be JSON

//             const res = await api.post("record-attendance/", {
//               name: qrData.username,
//               student_id: qrData.student_id,
//               email: qrData.email,
//               course: qrData.course,
//             });

//             setData(res.data.record);
//             alert(res.data.message); // ✅ Show success message

//             if (html5QrCode.isScanning) await html5QrCode.stop();
//           } catch (err) {
//             console.error("Error processing QR:", err);

//             // ✅ Handle 400 → Already clocked in/out
//             if (err.response && err.response.status === 400) {
//               alert(err.response.data.error || "You have already clocked in/out today!");
//             }
//           }
//         },
//         (errorMessage) => console.log("QR Error:", errorMessage)
//       )
//       .catch((err) => console.log("Start error:", err));

//     return () => {
//       if (html5QrCode.isScanning) html5QrCode.stop().catch(() => {});
//     };
//   }, []);

//   return (
//     <div style={{ padding: "20px" }}>
//       <h2>📷 Take Attendance</h2>

//       {/* QR Scanner */}
//       <div
//         id="reader"
//         style={{ width: "300px", height: "300px", border: "2px solid black" }}
//       ></div>

//       {/* Preview scanned data */}
//       {data && (
//         <div style={{ marginTop: "20px" }}>
//           <p><b>Name:</b> {data.name}</p>
//           <p><b>Student ID:</b> {data.student_id}</p>
//           <p><b>Email:</b> {data.email}</p>
//           <p><b>Course:</b> {data.course}</p>
//           <p><b>Clock In:</b> {data.clock_in ? new Date(data.clock_in).toLocaleTimeString() : "-"}</p>
//           <p><b>Clock Out:</b> {data.clock_out ? new Date(data.clock_out).toLocaleTimeString() : "-"}</p>
//           <p><b>Date:</b> {data.date}</p>
//         </div>
//       )}
//     </div>
//   );
// }

// //without css code💋💋💋💋🥹🥹🥹🥹🥹🥹😍😍😍😍😍
// import React, { useEffect, useState, useRef } from "react";
// import { Html5Qrcode } from "html5-qrcode";
// import api from "../auth/api";
// import { useNavigate } from "react-router-dom";
// export default function TakeAttendance() {
//   const [data, setData] = useState(null);
//   const [message, setMessage] = useState("");
//   const scannerRef = useRef(null);
//   const startedRef = useRef(false);
//   const navigate = useNavigate();
//   useEffect(() => {
//     if (startedRef.current) return;
//     startedRef.current = true;

//     const html5QrCode = new Html5Qrcode("reader");
//     scannerRef.current = html5QrCode;

//     html5QrCode
//       .start(
//         { facingMode: "environment" },
//         { fps: 10, qrbox: { width: 250, height: 250 } },
//         async (decodedText) => {
//           try {
//             setMessage("Processing QR...");
//             const qrData = JSON.parse(decodedText); // QR must be JSON

//             // ✅ Send QR data to backend
//             const res = await api.post("record-attendance/", {
//               name: qrData.username,
//               student_id: qrData.student_id,
//               email: qrData.email,
//               course: qrData.course,
//               timestamp: qrData.timestamp, // include timestamp from QR
//             });

//             setData(res.data.record);
//             setMessage("✅ Attendance recorded successfully!");

//             // Stop scanner after successful scan
//             if (html5QrCode.isScanning) await html5QrCode.stop();
//           } catch (err) {
//             console.error("Error processing QR:", err);

//             // ✅ Handle backend messages properly
//             if (err.response) {
//               const backendMsg = err.response.data.error;

//               if (backendMsg?.toLowerCase().includes("expired")) {
//                 alert("⏱️ QR Code expired! Please generate a new one.");
//                 setMessage("⏱️ QR Code expired! Please generate a new one.");
//               } else if (backendMsg?.toLowerCase().includes("already")) {
//                 setMessage("⚠️ You have already clocked in/out today!");
//               } else {
//                 setMessage("❌ Invalid QR Code.");
//               }
//             } else {
//               setMessage("⚠️ Something went wrong. Please try again.");
//             }
//           } finally {
//             // Message disappears after 5s
//             setTimeout(() => setMessage(""), 10000);
//           }
//         },
//         (errorMessage) => {
//           // ignore decoding errors
//         }
//       )
//       .catch((err) => console.log("Start error:", err));

//     return () => {
//       if (html5QrCode.isScanning) html5QrCode.stop().catch(() => {});
//     };
//   }, []);

//   return (
//     <>
//     <button onClick={() => navigate("/AdminDashboard")} style={{margin:"50px"}}>👈Back</button> 
//     <div style={{ padding: "20px", textAlign: "center" }}>
//       <h2>📷 Take Attendance</h2>

//       {/* QR Scanner */}
//       <div
//         id="reader"
//         style={{
//           width: "300px",
//           height: "300px",
//           border: "2px solid black",
//           borderRadius: "10px",
//           margin: "0 auto",
//         }}
//       ></div>

//       {/* Status Message */}
//       {message && (
//         <p
//           style={{
//             marginTop: "15px",
//             color:
//               message.includes("✅") ? "green" :
//               message.includes("⏱️") ? "orange" :
//               message.includes("⚠️") ? "orange" : "red",
//             fontWeight: "bold",
//           }}
//         >
//           {message}
//         </p>
//       )}

//       {/* Display Data */}
//       {data && (
//         <div style={{ marginTop: "20px", textAlign: "left", display: "inline-block" }}>
//           <p><b>Name:</b> {data.name}</p>
//           <p><b>Student ID:</b> {data.student_id}</p>
//           <p><b>Email:</b> {data.email}</p>
//           <p><b>Course:</b> {data.course}</p>
//           <p><b>Clock In:</b> {data.clock_in ? new Date(data.clock_in).toLocaleTimeString() : "-"}</p>
//           <p><b>Clock Out:</b> {data.clock_out ? new Date(data.clock_out).toLocaleTimeString() : "-"}</p>
//           <p><b>Date:</b> {data.date}</p>
//         </div>
//       )}
//     </div>
//     </>
//   );
// }
// //;alskdfjl;askjd🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍
// import React, { useEffect, useState, useRef } from "react";
// import { Html5Qrcode } from "html5-qrcode";
// import api from "../auth/api";
// import { useNavigate } from "react-router-dom";
// import "./TakeAttendance.css"; // ✅ add this line to use your CSS file

// export default function TakeAttendance() {
//   const [data, setData] = useState(null);
//   const [message, setMessage] = useState("");
//   const scannerRef = useRef(null);
//   const startedRef = useRef(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (startedRef.current) return;
//     startedRef.current = true;

//     const html5QrCode = new Html5Qrcode("reader");
//     scannerRef.current = html5QrCode;

//     html5QrCode
//       .start(
//         { facingMode: "environment" },
//         { fps: 10, qrbox: { width: 250, height: 250 } },
//         async (decodedText) => {
//           try {
//             setMessage("Processing QR...");
//             const qrData = JSON.parse(decodedText); // QR must be JSON

//             // ✅ Send QR data to backend
//             const res = await api.post("record-attendance/", {
//               name: qrData.username,
//               student_id: qrData.student_id,
//               email: qrData.email,
//               course: qrData.course,
//               timestamp: qrData.timestamp, // include timestamp from QR
//             });

//             setData(res.data.record);
//             setMessage("✅ Attendance recorded successfully!");

//             // Stop scanner after successful scan
//             if (html5QrCode.isScanning) await html5QrCode.stop();
//           } catch (err) {
//             console.error("Error processing QR:", err);

//             if (err.response) {
//               const backendMsg = err.response.data.error;

//               if (backendMsg?.toLowerCase().includes("expired")) {
//                 alert("⏱️ QR Code expired! Please generate a new one.");
//                 setMessage("⏱️ QR Code expired! Please generate a new one.");
//               } else if (backendMsg?.toLowerCase().includes("already")) {
//                 setMessage("⚠️ You have already clocked in/out today!");
//               } else {
//                 setMessage("❌ Invalid QR Code.");
//               }
//             } else {
//               setMessage("⚠️ Something went wrong. Please try again.");
//             }
//           } finally {
//             setTimeout(() => setMessage(""), 10000);
//           }
//         },
//         (errorMessage) => {
//           // ignore decoding errors
//         }
//       )
//       .catch((err) => console.log("Start error:", err));

//     return () => {
//       if (html5QrCode.isScanning) html5QrCode.stop().catch(() => {});
//     };
//   }, []);

//   return (
//     <>
//       <div className="take-attendance-page">
//         <div className="back-arrow-container">
//           <button
//             onClick={() => navigate("/AdminDashboard")}
//             className="back-btn"
//           >
//             👈 Back
//           </button>
//         </div>

//         <h2 className="title">📷 Take Attendance</h2>

//         {/* QR Scanner */}
//         <div id="reader" className="qr-box"></div>

//         {/* Status Message */}
//         {message && <p className="status-msg">{message}</p>}

//         {/* Display Data */}
//         {data && (
//           <div className="record-box">
//             <p>
//               <b>Name:</b> {data.name}
//             </p>
//             <p>
//               <b>Student ID:</b> {data.student_id}
//             </p>
//             <p>
//               <b>Email:</b> {data.email}
//             </p>
//             <p>
//               <b>Course:</b> {data.course}
//             </p>
//             <p>
//               <b>Clock In:</b>{" "}
//               {data.clock_in ? new Date(data.clock_in).toLocaleTimeString() : "-"}
//             </p>
//             <p>
//               <b>Clock Out:</b>{" "}
//               {data.clock_out ? new Date(data.clock_out).toLocaleTimeString() : "-"}
//             </p>
//             <p>
//               <b>Date:</b> {data.date}
//             </p>
//           </div>
//         )}
//       </div>
//     </>
//   );
// }
//🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍

import React, { useEffect, useState, useRef } from "react";
import { Html5Qrcode } from "html5-qrcode";
import api from "../auth/api";
import { useNavigate } from "react-router-dom";
import "./TakeAttendance.css"; // keep your CSS
import { FaArrowLeft } from "react-icons/fa";
import img from '../assets/logo.png';
import { CgProfile } from "react-icons/cg";
import { Link } from "react-router-dom";
import { FaBars } from "react-icons/fa6";



export default function TakeAttendance() {
  const [data, setData] = useState(null);
  const [message, setMessage] = useState("");
  const scannerRef = useRef(null);
  const startedRef = useRef(false);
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
useEffect(() => {
  if (startedRef.current) return;
  startedRef.current = true;

  const html5QrCode = new Html5Qrcode("reader");
  scannerRef.current = html5QrCode;

  setTimeout(() => {
    html5QrCode
      .start(
        { facingMode: "environment" },
        { fps: 15, qrbox: { width: 300, height: 300 } },
        async (decodedText) => {
          console.log("📸 Raw decodedText:", decodedText);
          setMessage("Processing QR...");

          try {
            let qrData;

            // ✅ Step 1: Parse QR
            try {
              qrData = JSON.parse(decodedText);
              console.log("✅ Parsed QR data:", qrData);
            } catch (jsonErr) {
              console.error("❌ Not valid JSON:", jsonErr);
              alert("Invalid QR Code format — not JSON!");
              setMessage("❌ Invalid QR Code format!");
              return;
            }

            // ✅ Step 2: Send QR data to backend
            const res = await api.post("record-attendance/", {
              name: qrData.name,
              student_id: qrData.student_id,
              email: qrData.email,
              course: qrData.course,
              timestamp: qrData.timestamp,
              latitude: qrData.latitude,
              longitude: qrData.longitude,
            });

            console.log("✅ Backend Response:", res.data);
            setData(res.data.record);
            setMessage("✅ Attendance recorded successfully!");

            // ✅ Stop scanner after success
            if (scannerRef.current?.isScanning)
              await scannerRef.current.stop();

          } catch (err) {
            console.error("🚫 Error processing QR:", err);

            // ✅ Step 3: Handle backend errors clearly
            if (err.response && err.response.data) {
              const msg =
                err.response.data.error ||
                err.response.data.detail ||
                "Server error";

              if (msg.toLowerCase().includes("already taken")) {
                setMessage("⚠️ You have already taken attendance!");
                alert("⚠️ You have already taken attendance!");
              } else if (msg.toLowerCase().includes("clock-out")) {
                setMessage("⚠️ Please clock in before clocking out!");
                alert("⚠️ Please clock in before clocking out!");
              } else if (msg.toLowerCase().includes("expired")) {
                setMessage("⚠️ This QR code has expired!");
                alert("⚠️ This QR code has expired!");
              } else {
                setMessage("⚠️ " + msg);
                alert("⚠️ " + msg);
              }
            } else {
              setMessage("⚠️ Network or unexpected error occurred.");
              alert("⚠️ Network or unexpected error occurred.");
            }
          } finally {
            // ✅ Step 4: Clear message after 5 seconds (doesn't affect CSS)
            setTimeout(() => setMessage(""), 5000);
          }
        },
        (errorMessage) => {
          // optional: console.log("Decoding error:", errorMessage);
        }
      )
      .then(() => console.log("✅ Scanner started!"))
      .catch((err) => console.error("🚫 Start error:", err));
  }, 500);

  // ✅ Clean up scanner when leaving
  return () => {
    if (html5QrCode.isScanning) html5QrCode.stop().catch(() => {});
  };
}, []);

  // useEffect(() => {
  //   if (startedRef.current) return;
  //   startedRef.current = true;

  //   const html5QrCode = new Html5Qrcode("reader");
  //   scannerRef.current = html5QrCode;

  //   // Wait a short moment to ensure #reader is mounted
  //   setTimeout(() => {
  //     html5QrCode
  //       .start(
  //         { facingMode: "environment" },
  //         { fps: 15, qrbox: { width: 300, height: 300 } },
  //         async (decodedText) => {
  //           console.log("📸 Raw decodedText:", decodedText);
  //           setMessage("Processing QR...");

  //           try {
  //             let qrData;
  //             try {
  //               qrData = JSON.parse(decodedText);
  //               console.log("✅ Parsed QR data:", qrData);
  //             } catch (jsonErr) {
  //               console.error("❌ Not valid JSON:", jsonErr);
  //               alert("Invalid QR Code format — not JSON!");
  //               setMessage("❌ Invalid QR Code format!");
  //               return;
  //             }
  //             console.log("QR Data being sent:", {
  //                 name: qrData.name,
  //                 student_id: qrData.student_id,
  //                 email: qrData.email,
  //                 course: qrData.course,
  //                 timestamp: qrData.timestamp,
  //                 latitude: qrData.latitude,
  //                 longitude: qrData.longitude,
  //             });

  //             // Send QR data to backend
  //             const res = await api.post("record-attendance/", {
  //               name: qrData.name,
  //               student_id: qrData.student_id,
  //               email: qrData.email,
  //               course: qrData.course,
  //               timestamp: qrData.timestamp,
  //               latitude: qrData.latitude,   // ← add this
  //               longitude: qrData.longitude, // ← add this
  //             });

  //             console.log("✅ Backend Response:", res.data);
  //             setData(res.data.record);
  //             setMessage("✅ Attendance recorded successfully!");

  //             // Stop scanner after success
  //             if (scannerRef.current?.isScanning)
  //               await scannerRef.current.stop();
  //           } catch (err) {
  //             console.error("🚫 Error processing QR:", err);
  //             if (err.response) {
  //               const backendMsg = err.response.data.error || "Server error";
  //               alert("Backend says: " + backendMsg);
  //               setMessage("⚠️ " + backendMsg);
  //             } else {
  //               setMessage("⚠️ Something went wrong. Check console.");
  //             }
  //           }
  //         },
  //         (errorMessage) => {
  //           // optionally log decoding errors
  //           // console.log("Decoding error:", errorMessage);
  //         }
  //       )
  //       .then(() => console.log("✅ Scanner started!"))
  //       .catch((err) => console.error("🚫 Start error:", err));
  //   }, 500);

  //   return () => {
  //     if (html5QrCode.isScanning) html5QrCode.stop().catch(() => {});
  //   };
  // }, []);

  const [menuOpen, setMenuOpen] = useState(false);
  
    const toggleMenu = () => {
      setMenuOpen((prev) => !prev);
    };

  return (
    <div className="take-attendance-page">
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

        
      <br/><br/><br/><br/>
      <div className="back-arrow-container">
         <FaArrowLeft size={36} onClick={() => navigate(-1)} />
       </div>
      <h2 className="title">📷 Take Attendance</h2>

      {/* QR Scanner */}
      <div id="reader"></div>

      {/* Status Message */}
      {message && <p className="status-msg">{message}</p>}

      {/* Display Data */}
      {data && (
        <div className="record-box">
          <p><b>Name:</b> {data.name}</p>
          <p><b>Student ID:</b> {data.student_id}</p>
          <p><b>Email:</b> {data.email}</p>
          <p><b>Course:</b> {data.course}</p>
          <p><b>Clock In:</b> {data.clock_in ? new Date(data.clock_in).toLocaleTimeString() : "-"}</p>
          <p><b>Clock Out:</b> {data.clock_out ? new Date(data.clock_out).toLocaleTimeString() : "-"}</p>
          <p><b>Date:</b> {data.date}</p>
        </div>
      )}
    </div>
  );
}


//responsive👈👈👈👈👈👈👈👈👈📍📍📍😍😍😍😍😍😍


// import React, { useEffect, useState, useRef } from "react";
// import { Html5Qrcode } from "html5-qrcode";
// import api from "../auth/api";
// import { useNavigate } from "react-router-dom";
// import { FaArrowLeft } from "react-icons/fa";
// import "./TakeAttendance.css"; // 👈 new CSS file

// export default function TakeAttendance() {
//   const [data, setData] = useState(null);
//   const [message, setMessage] = useState("");
//   const scannerRef = useRef(null);
//   const startedRef = useRef(false);
//   const navigate = useNavigate();

//   useEffect(() => {
    
//     if (startedRef.current) return;
//     startedRef.current = true;

//     const html5QrCode = new Html5Qrcode("reader");
//     scannerRef.current = html5QrCode;

//     html5QrCode
//       .start(
//         { facingMode: "environment" },
//         { fps: 10, qrbox: { width: 300, height: 300 } },
//         async (decodedText) => {
//           try {
//             setMessage("Processing QR...");
//             const qrData = JSON.parse(decodedText);

//             const res = await api.post(`record-attendance/`, {
//               name: qrData.username,
//               student_id: qrData.student_id,
//               email: qrData.email,
//               course: qrData.course,
//               timestamp: qrData.timestamp,
//             });

//             setData(res.data.record);
//             setMessage("✅ Attendance recorded successfully!");

//             if (html5QrCode.isScanning) await html5QrCode.stop();
//           } catch (err) {
//             console.error("Error processing QR:", err);
//             if (err.response) {
//               const backendMsg = err.response.data.error;
//               if (backendMsg?.toLowerCase().includes("expired")) {
//                 setMessage("⏱️ QR Code expired! Please generate a new one.");
//               } else if (backendMsg?.toLowerCase().includes("already")) {
//                 setMessage("⚠️ You have already clocked in/out today!");
//               } else {
//                 setMessage("❌ Invalid QR Code.");
//               }
//             } else {
//               setMessage("⚠️ Something went wrong. Please try again.");
//             }
//           } finally {
//             setTimeout(() => setMessage(""), 8000);
//           }
//         },
//         () => { }
//       )
//       .catch((err) => console.log("Start error:", err));

//     return () => {
//       if (html5QrCode.isScanning) html5QrCode.stop().catch(() => { });
//     };
//   }, [data]);

//   return (
//     <div className="take-attendance-page">

//       <div className="back-arrow-container">
//         <FaArrowLeft size={32} onClick={() => navigate(-1)} />
//       </div>
//       <h2 className="title">📷 Take Attendance</h2>

//       {/* QR Scanner Box */}
//       <div id="reader" className="qr-box"></div>

//       {/* Status Message */}
//       {message && <p className="status-msg">{message}</p>}

//       {/* Scanned Data */}
//       {data && (
//         <div className="record-box">
//           <p><b>Name:</b> {data.name}</p>
//           <p><b>Student ID:</b> {data.student_id}</p>
//           <p><b>Email:</b> {data.email}</p>
//           <p><b>Course:</b> {data.course}</p>
//           <p><b>Clock In:</b> {data.clock_in ? new Date(data.clock_in).toLocaleTimeString() : "-"}</p>
//           <p><b>Clock Out:</b> {data.clock_out ? new Date(data.clock_out).toLocaleTimeString() : "-"}</p>
//           <p><b>Date:</b> {data.date}</p>
//         </div>
//       )}
//     </div>
//   );
// }



//responsive with css👈👈👈👈👈👈👈👈👈👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓👩🏻‍🎓📍📍📍😍😍😍😍😍😍
// import React, { useEffect, useState, useRef } from "react";
// import { Html5Qrcode } from "html5-qrcode";
// import api from "../auth/api";
// import { useNavigate } from "react-router-dom";
// import { FaArrowLeft } from "react-icons/fa";
// import "./TakeAttendance.css";

// export default function TakeAttendance() {
//   const [data, setData] = useState(null);
//   const [message, setMessage] = useState("");
//   const scannerRef = useRef(null);
//   const startedRef = useRef(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (startedRef.current) return; // ✅ prevent multiple starts
//     startedRef.current = true;

//     const html5QrCode = new Html5Qrcode("reader");
//     scannerRef.current = html5QrCode;

//     html5QrCode
//       .start(
//         { facingMode: "environment" },
//         { fps: 10, qrbox: { width: 300, height: 300 } },
//         async (decodedText) => {
//           try {
//             setMessage("Processing QR...");
//             const qrData = JSON.parse(decodedText); // ✅ QR must be JSON

//             // ✅ Send QR data to backend
//             const res = await api.post("record-attendance/", {
//               name: qrData.username,
//               student_id: qrData.student_id,
//               email: qrData.email,
//               course: qrData.course,
//               timestamp: qrData.timestamp,
//             });

//             setData(res.data.record);
//             setMessage("✅ Attendance recorded successfully!");

//             // ✅ Stop scanner after successful scan
//             if (html5QrCode.isScanning) await html5QrCode.stop();
//           } catch (err) {
//             console.error("Error processing QR:", err);

//             if (err.response) {
//               const backendMsg = err.response.data.error;
//               if (backendMsg?.toLowerCase().includes("expired")) {
//                 setMessage("⏱️ QR Code expired! Please generate a new one.");
//               } else if (backendMsg?.toLowerCase().includes("already")) {
//                 setMessage("⚠️ You have already clocked in/out today!");
//               } else {
//                 setMessage("❌ Invalid QR Code.");
//               }
//             } else {
//               setMessage("⚠️ Something went wrong. Please try again.");
//             }
//           } finally {
//             // ✅ Auto-clear message after 5s
//             setTimeout(() => setMessage(""), 5000);
//           }
//         },
//         (errorMessage) => {
//           // Ignore decoding errors silently
//         }
//       )
//       .catch((err) => console.log("Start error:", err));

//     // ✅ Cleanup on unmount
//     return () => {
//       if (html5QrCode.isScanning) html5QrCode.stop().catch(() => {});
//     };
//   }, []); // ✅ Run only once

//   return (
//     <div className="take-attendance-page">
//       <div className="back-arrow-container">
//         <FaArrowLeft size={32} onClick={() => navigate(-1)} />
//       </div>

//       <h2 className="title">📷 Take Attendance</h2>

//       {/* QR Scanner Box */}
//       <div id="reader" className="qr-box"></div>

//       {/* Status Message */}
//       {message && <p className="status-msg">{message}</p>}

//       {/* Scanned Data */}
//       {data && (
//         <div className="record-box">
//           <p><b>Name:</b> {data.name}</p>
//           <p><b>Student ID:</b> {data.student_id}</p>
//           <p><b>Email:</b> {data.email}</p>
//           <p><b>Course:</b> {data.course}</p>
//           <p>
//             <b>Clock In:</b>{" "}
//             {data.clock_in ? new Date(data.clock_in).toLocaleTimeString() : "-"}
//           </p>
//           <p>
//             <b>Clock Out:</b>{" "}
//             {data.clock_out ? new Date(data.clock_out).toLocaleTimeString() : "-"}
//           </p>
//           <p><b>Date:</b> {data.date}</p>
//         </div>
//       )}
//     </div>
//   );
// }



// import React, { useEffect, useState, useRef } from "react";
// import { Html5Qrcode } from "html5-qrcode";
// import api from "../auth/api";
// import { useNavigate } from "react-router-dom";
// import { FaArrowLeft } from "react-icons/fa";
// import "./TakeAttendance.css";

// export default function TakeAttendance() {
//   const [data, setData] = useState(null);
//   const [message, setMessage] = useState("");
//   const scannerRef = useRef(null);
//   const startedRef = useRef(false);
//   const navigate = useNavigate();

//   useEffect(() => {
//     if (startedRef.current) return;
//     startedRef.current = true;

//     const html5QrCode = new Html5Qrcode("reader");
//     scannerRef.current = html5QrCode;

//     const startScanner = () => {
//       html5QrCode
//         .start(
//           { facingMode: "environment" },
//           { fps: 10, qrbox: { width: 300, height: 300 } },
//           async (decodedText) => {
//             console.log("🔍 Scanned text:", decodedText);

//             if (!decodedText) return;

//             try {
//               setMessage("Processing QR...");

//               // ✅ Try parsing QR content
//               let qrData;
//               try {
//                 qrData = JSON.parse(decodedText);
//               } catch {
//                 setMessage("⚠️ Invalid QR Format!");
//                 console.warn("QR content is not valid JSON:", decodedText);
//                 return;
//               }

//               // ✅ Check expected fields
//               if (
//                 !qrData.username ||
//                 !qrData.student_id ||
//                 !qrData.email ||
//                 !qrData.course
//               ) {
//                 setMessage("❌ Missing data in QR Code!");
//                 return;
//               }

//               // ✅ Send to backend
//               const res = await api.post(`record-attendance/`, {
//                 name: qrData.username,
//                 student_id: qrData.student_id,
//                 email: qrData.email,
//                 course: qrData.course,
//                 timestamp: qrData.timestamp,
//               });

//               setData(res.data.record);
//               setMessage("✅ Attendance recorded successfully!");

//               if (html5QrCode.isScanning) await html5QrCode.stop();
//             } catch (err) {
//               console.error("Error processing QR:", err);

//               if (err.response) {
//                 const backendMsg = err.response.data.error;
//                 if (backendMsg?.toLowerCase().includes("expired")) {
//                   setMessage("⏱️ QR Code expired! Please generate a new one.");
//                 } else if (backendMsg?.toLowerCase().includes("already")) {
//                   setMessage("⚠️ You have already clocked in/out today!");
//                 } else {
//                   setMessage("❌ Invalid QR Code data.");
//                 }
//               } else {
//                 setMessage("⚠️ Something went wrong. Please try again.");
//               }

//               // Restart scanner after 3 seconds if failure
//               setTimeout(() => {
//                 if (!html5QrCode.isScanning) startScanner();
//               }, 3000);
//             } finally {
//               setTimeout(() => setMessage(""), 8000);
//             }
//           },
//           (scanError) => {
//             // Ignore continuous scan errors to prevent console spam
//           }
//         )
//         .catch((err) => console.log("Scanner start error:", err));
//     };

//     startScanner();

//     // Cleanup
//     return () => {
//       if (html5QrCode.isScanning) html5QrCode.stop().catch(() => {});
//     };
//   }, []);

//   return (
//     <div className="take-attendance-page">
//       <div className="back-arrow-container">
//         <FaArrowLeft size={32} onClick={() => navigate(-1)} />
//       </div>

//       <h2 className="title">📷 Take Attendance</h2>

//       {/* QR Scanner Box */}
//       <div id="reader" className="qr-box"></div>

//       {/* Status Message */}
//       {message && <p className="status-msg">{message}</p>}

//       {/* Scanned Data */}
//       {data && (
//         <div className="record-box">
//           <p><b>Name:</b> {data.name}</p>
//           <p><b>Student ID:</b> {data.student_id}</p>
//           <p><b>Email:</b> {data.email}</p>
//           <p><b>Course:</b> {data.course}</p>
//           <p><b>Clock In:</b> {data.clock_in ? new Date(data.clock_in).toLocaleTimeString() : "-"}</p>
//           <p><b>Clock Out:</b> {data.clock_out ? new Date(data.clock_out).toLocaleTimeString() : "-"}</p>
//           <p><b>Date:</b> {data.date}</p>
//         </div>
//       )}
//     </div>
//   );
// }
