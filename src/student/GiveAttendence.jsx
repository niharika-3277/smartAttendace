// import React, { useState } from "react";
// import { QRCodeSVG } from "qrcode.react";

// export default function GiveAttendance() {
//   const [qrData, setQrData] = useState("");

//   const student = {
//     name: "Niharika",
//     student_id: "STU123",
//     email: "john@example.com",
//     phone_no: "9876543210",
//     course: "Full Stack Development",
//   };

//   const handleGenerateQR = (type) => {
//     const data = {
//       name: student.name,
//       student_id: student.student_id,
//       action: type,
//       timestamp: new Date().toISOString(),
//     };

//     const stringData = JSON.stringify(data);
//     setQrData(stringData);
//   };

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h2>Give Attendance</h2>
//       <div style={{ marginBottom: "20px" }}>
//         <button onClick={() => handleGenerateQR("Clock In")}>Clock In</button>
//         <button onClick={() => handleGenerateQR("Clock Out")} style={{ marginLeft: "10px" }}>
//           Clock Out
//         </button>
//       </div>

//       {qrData ? (
//         <div style={{ display: "inline-block", padding: "20px", background: "#f0f0f0", borderRadius: "8px" }}>
//           <h3>Scan this QR</h3>
//           <QRCodeSVG key={qrData} value={qrData} size={200} />
//         </div>
//       ) : (
//         <p>Click a button to generate QR code</p>
//       )}
//     </div>
//   );
// }

// import React, { useState, useEffect } from "react";
// import { QRCodeSVG } from "qrcode.react";
// import axios from "axios";

// export default function GiveAttendance() {
//   const [qrData, setQrData] = useState("");
//   const [student, setStudent] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem("access_token");
//     if (!token) return;

//     // Fetch logged-in student details
//     axios
//       .get("http://localhost:8000/api/student-profile/me/", {
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//       })
//       .then((res) => {
//         setStudent(res.data);
//       })
//       .catch((err) => {
//         console.error("Error fetching student profile:", err);
//         // fallback: use user info from localStorage if you want
//         const user = localStorage.getItem("user");
//         if (user) setStudent(JSON.parse(user));
//       });
//   }, []);

//   const handleGenerateQR = (type) => {
//     if (!student) return;

//     const data = {
//       ...student,
//       action: type, // "Clock In" or "Clock Out"
//       timestamp: new Date().toISOString(),
//     };

//     setQrData(JSON.stringify(data));
//   };

//   if (!student) {
//     return <p>Loading student data...</p>;
//   }

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h2>Give Attendance</h2>
//       <div style={{ marginBottom: "20px" }}>
//         <button onClick={() => handleGenerateQR("Clock In")}>Clock In</button>
//         <button
//           onClick={() => handleGenerateQR("Clock Out")}
//           style={{ marginLeft: "10px" }}
//         >
//           Clock Out
//         </button>
//       </div>

//       {qrData ? (
//         <div
//           style={{
//             display: "inline-block",
//             padding: "20px",
//             background: "#f0f0f0",
//             borderRadius: "8px",
//           }}
//         >
//           <h3>Scan this QR</h3>
//           <QRCodeSVG value={qrData} size={200} />
//           <p style={{ marginTop: "10px", fontSize: "12px" }}>
//             Generated at: {new Date().toLocaleTimeString()}
//           </p>
//         </div>
//       ) : (
//         <p>Click a button to generate QR code</p>
//       )}
//     </div>
//   );
// }

// this is before css😭😭😭😭😭😭😭😫😫😫😫😫😫😫😍😍😍😍😍😍
// import React, { useState, useEffect } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import axios from "axios";

// export default function GiveAttendance() {
//   const [qrData, setQrData] = useState("");
//   const [student, setStudent] = useState(null);

//   useEffect(() => {
//     const token = localStorage.getItem("access_token");
//     if (!token) return;

//     axios
//       .get("http://localhost:8000/api/student-profile/me/", {
//         headers: { Authorization: `Bearer ${token}` },
//       })
//       .then((res) => setStudent(res.data))
//       .catch((err) => console.error(err));
//   }, []);

//   const handleGenerateQR = (type) => {
//     if (!student) return;

//     const data = {
//       ...student,
//       action: type,
//       timestamp: new Date().toISOString(),
//     };

//     setQrData(JSON.stringify(data));
//   };

//   if (!student) return <p>Loading student data...</p>;

//   return (
//     <div style={{ textAlign: "center", marginTop: "50px" }}>
//       <h2>Give Attendance</h2>
//       <div style={{ marginBottom: "20px" }}>
//         <button onClick={() => handleGenerateQR("Clock In")}>Clock In</button>
//         <button onClick={() => handleGenerateQR("Clock Out")} style={{ marginLeft: "10px" }}>
//           Clock Out
//         </button>
//       </div>

//       {qrData ? (
//         <div style={{ display: "inline-block", padding: "20px", background: "#f0f0f0", borderRadius: "8px" }}>
//           <h3>Scan this QR</h3>
//           <QRCodeCanvas value={qrData} size={200} />
//           <p style={{ marginTop: "10px", fontSize: "12px" }}>
//             Generated at: {new Date().toLocaleTimeString()}
//           </p>
//         </div>
//       ) : (
//         <p>Click a button to generate QR code</p>
//       )}
//     </div>
//   );
// }


//with out api inte👎👎💘👎👎👎👎❌❌❌❌❌❌❌❌👈👈👈

// import React, { useState, useEffect } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import axios from "axios";
// import api from "../auth/api";
// import "./GiveAttendance.css";

// export default function GiveAttendance() {
//   const [qrData, setQrData] = useState("");
//   const [student, setStudent] = useState(null);

//   // useEffect(() => {
//   //   const token = localStorage.getItem("access_token");
//   //   if (!token) return;

//   //   axios
//   //     .get("http://localhost:8000/api/student-profile/me/", {
//   //       headers: { Authorization: `Bearer ${token}` },
//   //     })
//   //     .then((res) => setStudent(res.data))
//   //     .catch((err) => console.error(err));
//   // }, []);
//   useEffect(() => {
//     const fetchStudent = async () => {
//       try {
//         const res = await api.get("me/"); // ✅ using api instance with token interceptors
//         setStudent(res.data);
//       } catch (err) {
//         console.error("Error fetching student:", err);
//       }
//     };

//     fetchStudent();
//   }, []);

//   const handleGenerateQR = (type) => {
//     if (!student) return;

//     const data = {
//       ...student,
//       action: type,
//       timestamp: new Date().toISOString(),
//     };

//     setQrData(JSON.stringify(data));
//   };

//   if (!student) return <p style={{ color: "#fff", textAlign: "center", marginTop: "50px" }}>Loading student data...</p>;

//   return (
//     <div className="give-attendance-page">
//       <div className="give-attendance-card">
//         <h2>Give Attendance</h2>

//         <div>
//           <button onClick={() => handleGenerateQR("Clock In")}>Clock In</button>
//           <button onClick={() => handleGenerateQR("Clock Out")}>Clock Out</button>
//         </div>

//         {qrData ? (
//           <div className="qr-box">
//             <h3>Scan this QR</h3>
//             <QRCodeCanvas value={qrData} size={200} />
//             <p>Generated at: {new Date().toLocaleTimeString()}</p>
//           </div>
//         ) : (
//           <p style={{ marginTop: "20px" }}>Click a button to generate QR code</p>
//         )}
//       </div>
//     </div>
//   );
// }

//WORKING🤬🤬🤬🤬🤬🤬🤬💋💋💋😍😍😍😍😍😍 before gps location checking 🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍🔍
// import React, { useState, useEffect } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import api from "../auth/api"; // ✅ use your api instance
// import "./GiveAttendance.css";
// import { FaArrowLeft } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";

// export default function GiveAttendance() {
//   const [qrData, setQrData] = useState("");
//   const [student, setStudent] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchStudent = async () => {
//       try {
//         const res = await api.get("student-profile/me/"); // ✅ using api instance with token interceptors
//         setStudent(res.data);
//       } catch (err) {
//         console.error("Error fetching student:", err);
//       }
//     };

//     fetchStudent();
//   }, []);

//   const handleGenerateQR = (type) => {
//     if (!student) return;

//     const data = {
//       ...student,
//       action: type,
//       timestamp: new Date().toISOString(),
//     };

//     setQrData(JSON.stringify(data));
//   };

//   if (!student)
//     return (
//       <p style={{ color: "#fff", textAlign: "center", marginTop: "50px" }}>
//         Loading student data...
//       </p>
//     );

//   return (
//     <div className="give-attendance-page">

//       <div className="give-attendance-card">
//         <h2>Give Attendance</h2>

//         <div>
//           <button onClick={() => handleGenerateQR("Clock In")} style={{marginRight:"20px"}}>Clock In</button>
//           <button onClick={() => handleGenerateQR("Clock Out")}>Clock Out</button>
//         </div>

//         {qrData ? (
//           <div className="qr-box">
//             <h3 className="text-secondary">Scan this QR</h3>
//             <QRCodeCanvas value={qrData} size={200} />
//             <p>Generated at: {new Date().toLocaleTimeString()}</p>
//           </div>
//         ) : (
//           <p style={{ marginTop: "20px" }}>Click a button to generate QR code</p>
//         )}
//       </div>
//     </div>
//   );
// }
//working💋💋💋💋💋💋💋💋💋💋💋💋💋💋💋with gps location checking

// import React, { useState } from "react";
// import api from "../auth/api";
// import "./GiveAttendance.css";

// export default function GiveAttendance() {
//   const [locationAllowed, setLocationAllowed] = useState(false);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);

//   const ALLOWED_LAT = 17.0048183;
//   const ALLOWED_LON = 82.2440585;
//   const ALLOWED_RADIUS = 1000; // meters

//   // Function to calculate distance using Haversine formula
//   const calculateDistance = (lat1, lon1, lat2, lon2) => {
//     const R = 6371000; // meters
//     const toRad = (x) => (x * Math.PI) / 180;
//     const dLat = toRad(lat2 - lat1);
//     const dLon = toRad(lon2 - lon1);
//     const a =
//       Math.sin(dLat / 2) ** 2 +
//       Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//     return R * c;
//   };

//   const checkLocation = () => {
//     setLoading(true);
//     setError("");

//     navigator.geolocation.getCurrentPosition(
//       async (position) => {
//         const { latitude, longitude } = position.coords;
//         const distance = calculateDistance(
//           latitude,
//           longitude,
//           ALLOWED_LAT,
//           ALLOWED_LON
//         );

//         if (distance <= ALLOWED_RADIUS) {
//           setLocationAllowed(true);
//           setError("");
//         } else {
//           setLocationAllowed(false);
//           setError(`⛔ You are not in the allowed location. Distance: ${distance.toFixed(2)}m`);
//         }
//         setLoading(false);
//       },
//       (err) => {
//         setError("Unable to get location. Please allow GPS access.");
//         setLoading(false);
//       }
//     );
//   };

//   const handleGiveAttendance = async () => {
//     if (!locationAllowed) {
//       setError("You must be within the allowed area to give attendance.");
//       return;
//     }

//     try {
//       setLoading(true);
//       const position = await new Promise((resolve, reject) =>
//         navigator.geolocation.getCurrentPosition(resolve, reject)
//       );
//       const { latitude, longitude } = position.coords;

//       // Send attendance to backend with coordinates
//       const response = await api.post("/record-attendance/", {
//         latitude,
//         longitude,
//       });

//       alert(response.data.message);
//     } catch (err) {
//       setError("Error recording attendance. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="give-attendance-page">
//       <h2>Give Attendance</h2>
//       <button onClick={checkLocation} disabled={loading}>
//         {loading ? "Checking location..." : "Check My Location"}
//       </button>

//       {error && <p style={{ color: "red" }}>{error}</p>}

//       {locationAllowed && (
//         <button onClick={handleGiveAttendance} className="submit-btn">
//           Give Attendance
//         </button>
//       )}
//     </div>
//   );
// }


// //gps current🔍🔍🔍🔍🔍🔍 working but not working in mobile view
import React, { useState, useEffect } from "react";
import { QRCodeCanvas } from "qrcode.react";
import api from "../auth/api";
import "./GiveAttendance.css";
import { FaArrowLeft } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import img from '../assets/logo.png';
import { Link } from "react-router-dom";
import { CgProfile } from "react-icons/cg";
import { FaBars } from "react-icons/fa6";


export default function GiveAttendance() {
  const [qrData, setQrData] = useState("");
  const [student, setStudent] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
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

  // 🎯 Allowed location setup
  const ALLOWED_LAT = 17.4079; // your fixed allowed latitude
  const ALLOWED_LON = 78.5963; // your fixed allowed longitude
  const ALLOWED_RADIUS = 3000; // meters (you can increase this if testing)



  // 📍 Haversine formula to calculate distance
  const calculateDistance = (lat1, lon1, lat2, lon2) => {
    const R = 6371000; // meters
    const toRad = (x) => (x * Math.PI) / 180;
    const dLat = toRad(lat2 - lat1);
    const dLon = toRad(lon2 - lon1);
    const a =
      Math.sin(dLat / 2) ** 2 +
      Math.cos(toRad(lat1)) *
      Math.cos(toRad(lat2)) *
      Math.sin(dLon / 2) ** 2;
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
    return R * c;
  };

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const res = await api.get("student-profile/me/");
        console.log("✅ Fetched student data:", res.data); // 👈 log the full object

        setStudent(res.data);
      } catch (err) {
        console.error("Error fetching student:", err);
      }
    };
    fetchStudent();
  }, []);

  // const checkLocationAndGenerateQR = (type) => {
  //   if (!student) return;
  //   setError("");
  //   setLoading(true);

  //   navigator.geolocation.getCurrentPosition(
  //     (position) => {
  //       const { latitude, longitude } = position.coords;
  //       const distance = calculateDistance(
  //         latitude,
  //         longitude,
  //         ALLOWED_LAT,
  //         ALLOWED_LON
  //       );

  //       if (distance <= ALLOWED_RADIUS) {
  //         // ✅ Within allowed area → Generate QR
  //         const data = {
  //           name: student.name,           // ✅ must match scanner/backend
  //           student_id: student.student_id,
  //           email: student.email,
  //           course: student.course || "N/A",
  //           action: type,
  //           timestamp: new Date().toISOString(),
  //           latitude,
  //           longitude,
  //         };
  //         setQrData(JSON.stringify(data));
  //         setError("");
  //       } else {
  //         // ❌ Outside allowed area
  //         setError(
  //           `⛔ You are not in the allowed location. Distance: ${distance.toFixed(
  //             2
  //           )}m`
  //         );
  //         setQrData("");
  //       }
  //       setLoading(false);
  //     },
  //     (err) => {
  //       setError("Unable to get location. Please allow GPS access.");
  //       setLoading(false);
  //     }
  //   );
  // };

  // //1235236852😭😭😭😭😭
  //   const checkLocationAndGenerateQR = (type) => {
  //     if (!student) return;
  //     setError("");
  //     setLoading(true);

  //     navigator.geolocation.getCurrentPosition(
  //       (position) => {
  //         const { latitude, longitude } = position.coords;
  //         const distance = calculateDistance(
  //           latitude,
  //           longitude,
  //           ALLOWED_LAT,
  //           ALLOWED_LON
  //         );

  //         if (distance <= ALLOWED_RADIUS) {
  //           const data = {
  //             name: student.username || "Unknown",  // ensure name exists
  //             student_id: student.student_id,
  //             email: student.email,
  //             course: student.course || "N/A",
  //             action: type,
  //             timestamp: new Date().toISOString(),
  //             latitude,
  //             longitude,
  //           };
  //           toast.success("✅ QR code generated successfully!");

  //           console.log("✅ Generated QR data:", data); // ✅ log inside the function
  //           setQrData(JSON.stringify(data));
  //           setError("");
  //         } else {
  //           toast.error(
  //             `⛔ You are not in the allowed location. Distance: ${distance.toFixed(
  //               2
  //             )}m`
  //           );
  //           setQrData("");
  //         }
  //         setLoading(false);
  //       },
  //       (err) => {
  //         toast.warning("Unable to get your location. Please turn on your location .");
  //         setLoading(false);
  //       }
  //     );
  //   };

  //   if (!student)
  //     return (
  //       <p style={{ color: "#fff", textAlign: "center", marginTop: "50px" }}>
  //         Loading student data...
  //       </p>
  //     );
  const checkLocationAndGenerateQR = (type) => {
    if (!student) {
      toast.error("Student data not loaded yet.");
      return;
    }

    setError("");
    setLoading(true);

    if (!navigator.geolocation) {
      toast.error("Geolocation not supported on this device.");
      setLoading(false);
      return;
    }

    // ✅ Call geolocation *immediately* (no async before)
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        console.log("📍User location:", latitude, longitude);

        const distance = calculateDistance(latitude, longitude, ALLOWED_LAT, ALLOWED_LON);
        console.log(`📏 Distance: ${distance.toFixed(2)}m`);

        if (distance <= ALLOWED_RADIUS) {
          try {
            // ✅ Fetch student data AFTER GPS success (not before)
            const res = await api.get("student-profile/me/");
            const data = res.data;
            const now = new Date();
            const formattedTimestamp = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")} ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;

            const qrPayload = {
              name: data.username || "Unknown",
              student_id: data.student_id,
              email: data.email,
              course: data.course || "N/A",
              action: type,
              // timestamp: new Date().toISOString(),
              timestamp: formattedTimestamp,  // ✅ use formatted one

              latitude,
              longitude,
            };

            console.log("✅ Generated QR data:", qrPayload);
            toast.success("✅ QR code generated successfully!");
            setQrData(JSON.stringify(qrPayload));
          } catch (err) {
            toast.error("Failed to fetch student info.");
            console.error(err);
          }
        } else {
          toast.error(`⛔ Not in allowed location (${distance.toFixed(2)}m away)`);
          setQrData("");
        }

        setLoading(false);
      },
      (err) => {
        console.error("❌ Geolocation error:", err);
        if (err.code === 1)
          toast.error("Location permission denied.");
        else if (err.code === 2)
          toast.error("Position unavailable. Try again outdoors.");
        else if (err.code === 3)
          toast.error("GPS timeout. Please retry.");
        else
          toast.error("Unable to get location.");
        setLoading(false);
      },
      { enableHighAccuracy: true, timeout: 80000, maximumAge: 0 }
    );
  };

  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => {
    setMenuOpen((prev) => !prev);
  };

  return (
    <div className="give-attendance-page">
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



      <ToastContainer position="top-center" autoClose={10000} />

      <div className="give-attendance-card">
        <div className="give-attendance-header">
          <FaArrowLeft
            size={26}
            onClick={() => navigate(-1)}
            className="back-arrow me-2"
          />
          <h1 className="attendance-title ms-2">🧑‍🏫 Give Attendance</h1>
        </div>


        <div className="d-flex justify-content-between">

          <button
            onClick={() => checkLocationAndGenerateQR("Clock In")}
            disabled={loading}
            style={{ marginRight: "20px" }}
          >
            {loading ? "Checking..." : "Clock In"}
          </button>

          <button
            onClick={() => checkLocationAndGenerateQR("Clock Out")}
            disabled={loading}
          >
            {loading ? "Checking..." : "Clock Out"}
          </button>
        </div>

        {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

        {qrData ? (
          <div className="qr-box">
            <h3 className="text-secondary">Scan this QR</h3>
            <QRCodeCanvas value={qrData || "No Data"} size={200} />
            <p>Generated at: {new Date().toLocaleTimeString()}</p>
          </div>
        ) : (
          <p style={{ marginTop: "20px" }}>Click a button to generate QR code</p>
        )}
      </div>
    </div>
  );
}

// // gps + qr + wizard integrated
// import React, { useState, useEffect } from "react";
// import { QRCodeCanvas } from "qrcode.react";
// import api from "../auth/api";
// import "./GiveAttendance.css";
// import { FaArrowLeft } from "react-icons/fa";
// import { useNavigate } from "react-router-dom";
// import { ToastContainer, toast } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// export default function GiveAttendance() {
//   const [qrData, setQrData] = useState("");
//   const [student, setStudent] = useState(null);
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showLocationWizard, setShowLocationWizard] = useState(false);
//   const [wizardType, setWizardType] = useState(""); // Clock In or Clock Out
//   const navigate = useNavigate();

//   // 🎯 Allowed location setup
//   const ALLOWED_LAT = 17.7294211;
//   const ALLOWED_LON = 83.3014319;
//   const ALLOWED_RADIUS = 3000; // meters

//   // 📍 Haversine formula
//   const calculateDistance = (lat1, lon1, lat2, lon2) => {
//     const R = 6371000;
//     const toRad = (x) => (x * Math.PI) / 180;
//     const dLat = toRad(lat2 - lat1);
//     const dLon = toRad(lon2 - lon1);
//     const a =
//       Math.sin(dLat / 2) ** 2 +
//       Math.cos(toRad(lat1)) *
//       Math.cos(toRad(lat2)) *
//       Math.sin(dLon / 2) ** 2;
//     const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
//     return R * c;
//   };

//   // Fetch student
//   useEffect(() => {
//     const fetchStudent = async () => {
//       try {
//         const res = await api.get("student-profile/me/");
//         setStudent(res.data);
//       } catch (err) {
//         console.error("Error fetching student:", err);
//       }
//     };
//     fetchStudent();
//   }, []);

//   // Original QR + location checker
//   const checkLocationAndGenerateQR = (type) => {
//     if (!student) return;
//     setError("");
//     setLoading(true);

//     navigator.geolocation.getCurrentPosition(
//       (position) => {
//         const { latitude, longitude } = position.coords;
//         const distance = calculateDistance(
//           latitude,
//           longitude,
//           ALLOWED_LAT,
//           ALLOWED_LON
//         );

//         if (distance <= ALLOWED_RADIUS) {
//           const data = {
//             name: student.username || "Unknown",
//             student_id: student.student_id,
//             email: student.email,
//             course: student.course || "N/A",
//             action: type,
//             timestamp: new Date().toISOString(),
//             latitude,
//             longitude,
//           };
//           toast.success("✅ QR code generated successfully!");
//           setQrData(JSON.stringify(data));
//           setError("");
//         } else {
//           toast.error(
//             `⛔ You are not in the allowed location. Distance: ${distance.toFixed(
//               2
//             )}m`
//           );
//           setQrData("");
//         }
//         setLoading(false);
//       },
//       (err) => {
//         toast.warning(
//           "Unable to get your location. Please turn on your location."
//         );
//         setLoading(false);
//       }
//     );
//   };

//   // Open wizard before requesting GPS
//   const handleWizardOpen = (type) => {
//     setWizardType(type);
//     setShowLocationWizard(true);
//   };

//   if (!student)
//     return (
//       <p style={{ color: "#fff", textAlign: "center", marginTop: "50px" }}>
//         Loading student data...
//       </p>
//     );

//   return (
//     <div className="give-attendance-page">
//       <ToastContainer position="top-center" autoClose={10000} />

//       <div className="give-attendance-card">
//         <div className="give-attendance-header">
//           <FaArrowLeft
//             size={36}
//             onClick={() => navigate(-1)}
//             className="back-arrow"
//           />
//           <h1 className="attendance-title">🧑‍🏫 Give Attendance</h1>
//         </div>

//         <div className="d-flex justify-content-between">
//           <button
//             onClick={() => handleWizardOpen("Clock In")}
//             disabled={loading}
//             style={{ marginRight: "20px" }}
//           >
//             {loading ? "Checking..." : "Clock In"}
//           </button>

//           <button
//             onClick={() => handleWizardOpen("Clock Out")}
//             disabled={loading}
//           >
//             {loading ? "Checking..." : "Clock Out"}
//           </button>
//         </div>

//         {error && <p style={{ color: "red", marginTop: "10px" }}>{error}</p>}

//         {qrData ? (
//           <div className="qr-box">
//             <h3 className="text-secondary">Scan this QR</h3>
//             <QRCodeCanvas value={qrData || "No Data"} size={200} />
//             <p>Generated at: {new Date().toLocaleTimeString()}</p>
//           </div>
//         ) : (
//           <p style={{ marginTop: "20px" }}>
//             Click a button to generate QR code
//           </p>
//         )}
//       </div>

//       {/* 🔹 Location Wizard */}
//       {showLocationWizard && (
//         <div className="location-wizard-overlay">
//           <div className="location-wizard-card">
//             <h2>📍 Location Required</h2>
//             <p>Please turn on your device location (GPS) to give attendance.</p>
//             <button
//               onClick={() => {
//                 // This will trigger the device location permission
//                 navigator.geolocation.getCurrentPosition(
//                   (position) => {
//                     // ✅ User allowed location
//                     setShowLocationWizard(false); // close wizard
//                     checkLocationAndGenerateQR(wizardType); // generate QR after getting location
//                   },
//                   (err) => {
//                     // ❌ User denied or location unavailable
//                     toast.warning(
//                       "Unable to get location. Please turn on your device GPS and allow access!"
//                     );
//                   },
//                   { enableHighAccuracy: true } // optional, more precise location
//                 );
//               }}
//             >
//               Turn On Location
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

