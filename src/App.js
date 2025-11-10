// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Login from "./auth/Login";  // import Login page
// import Regiser from "./auth/Register"

// function App() {
//   return (
//     <Router>
//       <Routes>
//         {/* Default route → Login page */}
//         <Route path="/" element={<Login />} />
//         <Route path="/register" element={<Regiser />} />
        
//       </Routes>
//     </Router>
//   );
// }

// export default App;
//📅📅📅📅📅📅📅
import { BrowserRouter, Routes, Route } from "react-router-dom";
import React, { useState } from 'react';
import Login from './auth/Login';
import AdminDashboard from './admin/AdminDashboard';
import TakeRecords from './admin/TakeRecords';
import Students from './admin/AddStudents';
import ShowAttendence from './admin/ShowAttendence'; 
import StudentDashboard from './student/StudentDashboard'; 
import GiveAttendence from './student/GiveAttendence';
import AttendenceRecords from './student/AttendenceRecords';
import Profile from "./auth/profile";
function App() {
  // ✅ State to pass new attendance between components
  const [newAttendance, setNewAttendance] = useState(null);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        
        <Route path="/AdminDashboard" element={<AdminDashboard />} /> 

        {/* Wrap in arrow function to pass props */}
        <Route 
          path="/admin/TakeRecords" 
          element={<TakeRecords onAttendanceRecorded={setNewAttendance} onNewAttendance={setNewAttendance} />} 
        />

        <Route path="/admin/AddStudents" element={<Students />} />

        <Route 
          path="/admin/ShowAttendence" 
          element={<ShowAttendence newAttendance={newAttendance} />}  
        />

        <Route path="/StudentDashboard" element={<StudentDashboard />} /> 
        <Route path="/student/GiveAttendence" element={<GiveAttendence />} />
        <Route path="/student/AttendenceRecords" element={<AttendenceRecords />} />


          <Route path="/auth/profile" element={<Profile />} />



      </Routes>
    </BrowserRouter>
  );
}

export default App;
