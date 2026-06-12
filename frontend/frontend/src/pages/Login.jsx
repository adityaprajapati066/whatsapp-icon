import axios from 'axios';
import React from 'react'
import { useState } from 'react';

function Login  ()  {
      const [email,setEmail] = useState("");
      const [password,setPassword] = useState("");

  const handleLogin = async () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  try {
    const res = await axios.post(
      "http://localhost:5000/api/auth/login",
      {
        email,
        password,
      }
    );

    localStorage.setItem(
      "token",
      res.data.token
    );

  localStorage.setItem(
  "user",
  JSON.stringify(res.data.user)
);
   setEmail("");
   setPassword("");

    alert("Login Successful");

    window.location.href = "/home";

  } catch (error) {
    console.log(error);

    alert("Login Failed");
  }
};

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
        <div className="w-96 bg-white p-8 rounded-x1 shadow-lg">
            <h1 className="text-3x1 font-bold text-center mb-6 text-black">LOGIN</h1>
             
             <input type="email"
                    placeholder="Enter Ema"
               className="w-full border p-3 rounded mb-4"
               value={email}
               onChange={(e)=>
                setEmail(e.target.value)
               }
               />

               <input type="password"
                    placeholder="Enter Pas"
               className="w-full border p-3 rounded mb-4"
               value={password}
               onChange={(e)=>
                setPassword(e.target.value)
               }
               />

               <button onClick={handleLogin} className="w-50 bg-green-600 text-white py-3 mx-15 rounded mr-30">Login</button>
               <br /> <br />
               <button onClick={() => {window.location.href="/register"}} className="w-40 bg-green-600 text-white py-3 mx-20 rounded mr-30">Register</button>
        </div>
      
    </div>
  )
}

export default Login;
