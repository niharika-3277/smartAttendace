// import React, { useState, useRef, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FaUser } from "react-icons/fa6";
// import { FaLock } from "react-icons/fa";
// import './Login.css';
// import api from './api';

// const Login = () => {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [otp, setOtp] = useState(new Array(6).fill(""));
//   const [error, setError] = useState('');
//   const [step, setStep] = useState(1);
//   const [timer, setTimer] = useState(0);
//   const [otpExpired, setOtpExpired] = useState(false);
//   const inputRefs = useRef([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     let countdown;
//     if (timer > 0) {
//       countdown = setInterval(() => setTimer((prev) => prev - 1), 1000);
//     } else if (timer === 0 && step === 2) {
//       setOtpExpired(true);
//     }
//     return () => clearInterval(countdown);
//   }, [timer, step]);

//   const handleChange = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   const handleOtpChange = (element, index) => {
//     if (isNaN(element.value)) return;
//     let newOtp = [...otp];
//     newOtp[index] = element.value;
//     setOtp(newOtp);
//     if (element.value && index < otp.length - 1) {
//       inputRefs.current[index + 1].focus();
//     }
//   };

//   const handleKeyDown = (e, index) => {
//     if (e.key === "Backspace" && !otp[index] && index > 0) {
//       inputRefs.current[index - 1].focus();
//     }
//   };

//   const handlePaste = (e) => {
//     e.preventDefault();
//     const pasteData = e.clipboardData.getData("text").slice(0, otp.length).split("");
//     let newOtp = [...otp];
//     pasteData.forEach((char, i) => {
//       newOtp[i] = char;
//       if (inputRefs.current[i]) {
//         inputRefs.current[i].value = char;
//       }
//     });
//     setOtp(newOtp);
//     const nextIndex = pasteData.length < otp.length ? pasteData.length : otp.length - 1;
//     inputRefs.current[nextIndex].focus();
//   };

//   const sendOtpHandler = async () => {
//     setError('');
//     try {
//       const res = await api.post('send-otp/', { email: form.email, password: form.password });
//       alert(res.data.message);
//       setStep(2);
//       setOtp(new Array(6).fill(""));
//       setOtpExpired(false);
//       setTimer(60);
//       if (inputRefs.current[0]) inputRefs.current[0].focus();
//     } catch (err) {
//       setError(err.response?.data?.error || 'User not found');
//     }
//   };

//   const submithandler = (e) => {
//     e.preventDefault();
//     sendOtpHandler();
//   };

//   const verifyOtpHandler = async (e) => {
//     e.preventDefault();
//     setError('');
//     try {
//       if (otpExpired) {
//         setError("OTP has expired. Please resend OTP.");
//         return;
//       }

//       const otpValue = otp.join("");
//       const res = await api.post('verify-otp/', { email: form.email, otp: otpValue });

//       localStorage.setItem('access_token', res.data.access);
//       localStorage.setItem('refresh_token', res.data.refresh);
//       localStorage.setItem('user', JSON.stringify(res.data.user));

//       const user = res.data.user;
//       if (res.data.role === "admin") navigate('/AdminDashboard');
//       else navigate('/StudentDashboard');
//     } catch (err) {
//       setError(err.response?.data?.error || 'Invalid OTP');
//     }
//   };

//   return (
//     <div className="login-page">
//       <div className="login-card">
//         <h1 className="login-title">Login</h1>
//         {error && <p className="error-message">{error}</p>}

//         {step === 1 ? (
//           <form onSubmit={submithandler}>
//             <div className="input-box">
//               <label>Email:</label>
//               <div className="input-wrapper">
//                 <input
//                   type="email"
//                   name="email"
//                   placeholder="Enter your email"
//                   value={form.email}
//                   onChange={handleChange}
//                   required
//                 />
//                 <FaUser className="icon" />
//               </div>
//             </div>

//             <div className="input-box">
//               <label>Password:</label>
//               <div className="input-wrapper">
//                 <input
//                   type="password"
//                   name="password"
//                   placeholder="Enter password"
//                   value={form.password}
//                   onChange={handleChange}
//                   required
//                 />
//                 <FaLock className="icon" />
//               </div>
//             </div>

//             <button type="submit" className="btn-primary">Send OTP</button>
//           </form>
//         ) : (
//           <form onSubmit={verifyOtpHandler}>
//             <h2>Enter OTP</h2>
//             <div className="otp-container">
//               {otp.map((data, index) => (
//                 <input
//                   key={index}
//                   type="text"
//                   maxLength="1"
//                   value={data}
//                   onChange={(e) => handleOtpChange(e.target, index)}
//                   onKeyDown={(e) => handleKeyDown(e, index)}
//                   onPaste={handlePaste}
//                   ref={(el) => (inputRefs.current[index] = el)}
//                 />
//               ))}
//             </div>
//             <button type="submit" className="btn-primary">Submit OTP</button>

//             <div className="timer">
//               {otpExpired ? (
//                 <p className="expired">OTP Expired</p>
//               ) : (
//                 <p>OTP valid for <b>{timer}s</b></p>
//               )}
//               <button type="button" onClick={sendOtpHandler} className="btn-link">
//                 Resend OTP
//               </button>
//             </div>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Login;

// for showing otp wrong msg❌❌❌❌❌❌❌❌❌❌❌❌👎👎👎👎👎👎👎👎👎👎👎👎👎👎
// import React, { useState, useRef, useEffect } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { FaUser } from "react-icons/fa6";
// import { FaLock } from "react-icons/fa";
// import './Login.css';
// import api from './api';

// const Login = () => {
//   const [form, setForm] = useState({ email: '', password: '' });
//   const [otp, setOtp] = useState(new Array(6).fill(""));
//   const [error, setError] = useState('');
//   const [step, setStep] = useState(1);
//   const [timer, setTimer] = useState(0);
//   const [otpExpired, setOtpExpired] = useState(false);
//   const inputRefs = useRef([]);
//   const navigate = useNavigate();

//   useEffect(() => {
//     let countdown;
//     if (timer > 0) countdown = setInterval(() => setTimer((prev) => prev - 1), 1000);
//     else if (timer === 0 && step === 2) setOtpExpired(true);
//     return () => clearInterval(countdown);
//   }, [timer, step]);

//   const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

//   const handleOtpChange = (element, index) => {
//     if (isNaN(element.value)) return;
//     const newOtp = [...otp];
//     newOtp[index] = element.value;
//     setOtp(newOtp);
//     if (element.value && index < otp.length - 1) inputRefs.current[index + 1].focus();
//   };

//   const handleKeyDown = (e, index) => {
//     if (e.key === "Backspace" && !otp[index] && index > 0) inputRefs.current[index - 1].focus();
//   };

//   const handlePaste = (e) => {
//     e.preventDefault();
//     const pasteData = e.clipboardData.getData("text").slice(0, otp.length).split("");
//     const newOtp = [...otp];
//     pasteData.forEach((char, i) => {
//       newOtp[i] = char;
//       if (inputRefs.current[i]) inputRefs.current[i].value = char;
//     });
//     setOtp(newOtp);
//     const nextIndex = pasteData.length < otp.length ? pasteData.length : otp.length - 1;
//     inputRefs.current[nextIndex].focus();
//   };

//   const sendOtpHandler = async () => {
//     setError('');
//     try {
//       const res = await api.post('send-otp/', { email: form.email, password: form.password });
//       alert(res.data.message);
//       setStep(2);
//       setOtp(new Array(6).fill(""));
//       setOtpExpired(false);
//       setTimer(60);
//       if (inputRefs.current[0]) inputRefs.current[0].focus();
//     } catch (err) {
//       setError(err.response?.data?.error || 'User not found');
//     }
//   };

//   const submithandler = (e) => {
//     e.preventDefault();
//     sendOtpHandler();
//   };

//   const verifyOtpHandler = async (e) => {
//     e.preventDefault();
//     setError('');
//     try {
//       if (otpExpired) return setError("OTP has expired. Please resend OTP.");

//       const otpValue = otp.join("");
//       const res = await api.post('verify-otp/', { email: form.email, otp: otpValue });

//       localStorage.setItem('access_token', res.data.access);
//       localStorage.setItem('refresh_token', res.data.refresh);
//       localStorage.setItem('user', JSON.stringify(res.data.user));

//       const user = res.data.user;
//       if (res.data.role === "admin") navigate('/AdminDashboard');
//       else navigate('/StudentDashboard');
//     } catch (err) {
//       setError(err.response?.data?.error || 'Invalid OTP');
//     }
//   };

//   return (
//     <div className="login-page">
//       <div className="login-card">

//         {step === 1 ? (
//           <form onSubmit={submithandler}>
//             {/* Floating Email Input */}
//             <h1 className="login-title">Login</h1>
//             {error && <p className="error-message">{error}</p>}

//             <div className="floating-input-box">
//               <FaUser className="icon" />
//               <input
//                 type="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 required
//                 className="floating-input"
//                 style={{paddingLeft:"50px"}}
//               />
//               <label className={form.email ? 'filled' : ''} style={{paddingLeft:"30px"}}>Email</label>
//             </div>

//             {/* Floating Password Input */}
//             <div className="floating-input-box">
//               <FaLock className="icon" />
//               <input
//                 type="password"
//                 name="password"
//                 value={form.password}
//                 onChange={handleChange}
//                 required
//                 className="floating-input"
//                 style={{paddingLeft:"50px"}}
//               />
//               <label className={form.password ? 'filled' : ''} style={{paddingLeft:"30px"}}>Password</label>
//             </div>

//             <button type="submit" className="btn-primary">Send OTP</button>
//           </form>
//         ) : (
//           <form onSubmit={verifyOtpHandler}>
//             <h2>Enter OTP</h2>
//             {otpExpired ? (
//               <h6 className="expired text-danger">OTP Expired</h6>
//             ) : (
//               <p style={{ color: "#36454F" }}>Time Remaining: <b>{timer}s</b></p>
//             )}
//             <div className="otp-container">
//               {otp.map((data, index) => (
//                 <input
//                   key={index}
//                   type="text"
//                   maxLength="1"
//                   value={data}
//                   onChange={(e) => handleOtpChange(e.target, index)}
//                   onKeyDown={(e) => handleKeyDown(e, index)}
//                   onPaste={handlePaste}
//                   ref={(el) => (inputRefs.current[index] = el)}
//                 />
//               ))}
//             </div>
//             <button type="submit" className="btn-primary">Submit OTP</button>

//             <div className="timer">
//               <br></br>
//               <p>Didn't recieve the code?</p>

//               <button type="button" onClick={sendOtpHandler} className="btn-link">
//                 <h6>Resend OTP</h6>
//               </button>
//             </div>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// };

// export default Login;


import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaUser } from "react-icons/fa6";
import { FaLock } from "react-icons/fa";
import './Login.css';
import api from './api';

const Login = () => {
  const [form, setForm] = useState({ email: '', password: '' });
  const [otp, setOtp] = useState(new Array(6).fill(""));
  const [error, setError] = useState('');
  const [step, setStep] = useState(1);
  const [timer, setTimer] = useState(0);
  const [otpExpired, setOtpExpired] = useState(false);
  const [loading, setLoading] = useState(false); // New loading state
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  useEffect(() => {
    let countdown;
    if (timer > 0) countdown = setInterval(() => setTimer(prev => prev - 1), 1000);
    else if (timer === 0 && step === 2) setOtpExpired(true);
    return () => clearInterval(countdown);
  }, [timer, step]);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleOtpChange = (element, index) => {
    if (isNaN(element.value)) return;
    const newOtp = [...otp];
    newOtp[index] = element.value;
    setOtp(newOtp);
    if (element.value && index < otp.length - 1) inputRefs.current[index + 1].focus();
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) inputRefs.current[index - 1].focus();
  };

  const handlePaste = (e) => {
    e.preventDefault();
    const pasteData = e.clipboardData.getData("text").slice(0, otp.length).split("");
    const newOtp = [...otp];
    pasteData.forEach((char, i) => {
      newOtp[i] = char;
      if (inputRefs.current[i]) inputRefs.current[i].value = char;
    });
    setOtp(newOtp);
    const nextIndex = pasteData.length < otp.length ? pasteData.length : otp.length - 1;
    inputRefs.current[nextIndex].focus();
  };

  const sendOtpHandler = async () => {
    if (loading) return;
    setError('');
    setLoading(true); // start loading
    try {
      const res = await api.post('send-otp/', { email: form.email, password: form.password });
      alert(res.data.message);
      setStep(2);
      setOtp(new Array(6).fill(""));
      setOtpExpired(false);
      setTimer(60);
      if (inputRefs.current[0]) inputRefs.current[0].focus();
    } catch (err) {
      setError(err.response?.data?.error || 'User not found');
    } finally {
      setLoading(false); // stop loading
    }
  };

  const submithandler = (e) => {
    e.preventDefault();
    sendOtpHandler();
  };

  const verifyOtpHandler = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true); // start loading
    try {
      if (otpExpired) return setError("OTP has expired. Please resend OTP.");

      const otpValue = otp.join("");
      const res = await api.post('verify-otp/', { email: form.email, otp: otpValue });
      // Clear any old tokens and user info
      localStorage.removeItem('access_token');
      localStorage.removeItem('refresh_token');
      localStorage.removeItem('user');
      localStorage.removeItem('role');

      localStorage.setItem('access_token', res.data.access);
      localStorage.setItem('refresh_token', res.data.refresh);
      localStorage.setItem('user', JSON.stringify(res.data.user));
      localStorage.setItem('role', res.data.role); // Store role

      if (res.data.role === "admin") navigate('/AdminDashboard');
      else navigate('/StudentDashboard');
    } catch (err) {
      setError(err.response?.data?.error || 'Invalid OTP'); // show OTP error
    } finally {
      setLoading(false); // stop loading
    }
  };

  return (
    <div className="login-page">
      <div className="login-card">

        {step === 1 ? (
          <form onSubmit={submithandler}>
            <h1 className="login-title">Login</h1>
            {error && <p className="error-message">{error}</p>}

            <div className="floating-input-box">
              <FaUser className="icon" />
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
                className="floating-input"
                style={{ paddingLeft: "50px" }}
              />
              <label className={form.email ? 'filled' : ''} style={{ paddingLeft: "30px" }}>Email</label>
            </div>

            <div className="floating-input-box">
              <FaLock className="icon" />
              <input
                type="password"
                name="password"
                value={form.password}
                onChange={handleChange}
                required
                className="floating-input"
                style={{ paddingLeft: "50px" }}
              />
              <label className={form.password ? 'filled' : ''} style={{ paddingLeft: "30px" }}>Password</label>
            </div>

            <button type="submit" className="btn-primary">
              {loading ? 'Sending OTP...' : 'Send OTP'}
            </button>
          </form>
        ) : (
          <form onSubmit={verifyOtpHandler}>
            <h2>Enter OTP</h2>
            {error && <p className="error-message">{error}</p>}
            {otpExpired ? (
              <h6 className="expired text-danger">OTP Expired</h6>
            ) : (
              <p style={{ color: "#36454F" }}>Time Remaining: <b>{timer}s</b></p>
            )}
            <div className="otp-container">
              {otp.map((data, index) => (
                <input
                  key={index}
                  type="text"
                  maxLength="1"
                  value={data}
                  onChange={(e) => handleOtpChange(e.target, index)}
                  onKeyDown={(e) => handleKeyDown(e, index)}
                  onPaste={handlePaste}
                  ref={(el) => (inputRefs.current[index] = el)}
                />
              ))}
            </div>
            <button type="submit" className="btn-primary">
              {loading ? 'Verifying...' : 'Submit OTP'}
            </button>

            <div className="timer">
              <p>Didn't receive the code?</p>
              <button type="button" onClick={sendOtpHandler} className="btn-link">
                <h6>Resend OTP</h6>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;
