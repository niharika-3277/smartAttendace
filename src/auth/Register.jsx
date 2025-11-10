import React from 'react'
import Login from "./Login"
import { useState,useEffect } from 'react';
import { Navigate } from 'react-router-dom';

function Register() {
    const [form, setForm] = useState({
        username: "",
        email: "",
        password: "",
        confirm_password: "",
    })
    const API_BASE = "http://127.0.0.1:8000";
    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };
    async function handleSubmit(e) {
        e.preventDefault();
        try {
            const res = await fetch(`${API_BASE}/api/register/`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(form)
            });

            if (res.ok) {
                setForm({
                    username: "",
                    email: "",
                    password: "",
                    confirm_password: "",
                });
                alert("user created successfully")
            }
            else {
                const errData = await res.json();
                console.error("error:", errData);
                alert(JSON.stringify(errData));
            }
        } catch (err) {
            console.error(err);
            alert("unexpected error")
        }

    }
    return (
        <div>
            <h1>Register</h1>
            {/* username:<input type='text' name='username' placeholder='enter you name' /><br /><br />
            Email:<input type='email' name='email' placeholder='enter your email' /><br /><br />
            Password:<input type='password' name='password' placeholder='enter password' /><br /><br />
            confirm Password:<input type='password' name='confirm_password' placeholder='enter confirm password' /><br /><br /> */}
            <form onSubmit={handleSubmit} style={{ marginBottom: 24 }}>
            User Name:
            <input type="text" name="username" value={form.username} onChange={handleChange} required/><br></br><br></br>
            Email:
            <input type="email" name="email" value={form.email} onChange={handleChange} required/><br></br><br></br>
            password:
            <input type="password" name="password" value={form.password} onChange={handleChange} required /><br></br><br></br>
            confirm password:
            <input type="password" name="confirm_password" value={form.confirm_password} onChange={handleChange} required/><br></br><br></br>
            <button type='submit'>submit</button>
            </form>
            <p>already have an account <a href='/'>Login</a></p>
        </div>
    )
}

export default Register