import axios from "axios";
import { useState } from "react";


function Register() {
 const [username,setUsername] = useState("");
 const [email,setEmail] = useState("");
 const [password,setPassword] = useState("");

 const handleRegister = async () => {
  try{
    await axios.post(
      `http://localhost:5000/api/auth/register`,
      {
        username,
        email,
        password,
      }
    );
     alert("Registration Successful");

     window.location.href = "/";
  }catch(error) {
    console.log(error);
    alert("Registration Failed");
  }
 };
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="w-100 bg-green-500 p-8 rounded-lg shadow-lg">
        <h1 className="text-3x1 text-center font-bold mb-6 ">Register</h1>

        <input className="mb-2 border-1 border-solid border-white rounded-lg p-2 ml-3" type="text"
          placeholder="Enter Your Name"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input className="mb-2 border-1 border-solid border-white rounded-lg p-2 ml-3" type="email"
          placeholder="Enter Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}       
         />

         <input className="mb-2 border-1 border-solid border-white rounded-lg p-2 ml-3" type="password"
          placeholder="Enter Password"
          onChange={(e) => setPassword(e.target.value)}
         />

         <button onClick={handleRegister} className="w-50 bg-green-700 ml-17 rounded-lg p-2 mt-5 text-white">Register</button>
      </div>
    </div>
  );
}

export default Register;