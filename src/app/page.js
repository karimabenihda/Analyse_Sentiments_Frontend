"use client"
import React, { useState } from 'react'
import axios from "axios"
import Swal from "sweetalert2";
import { useRouter } from 'next/navigation';

function page() {
  const [username,setUsername]=useState("");
  const [password,setPassword]=useState("");
  const [message,setMessage]=useState("");


const errorAlert=()=>{
  
 Swal.fire({
  title: "Incorrect Username or Password",
  text: "Please check your credentials and try again.",
  imageUrl: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR9oE-1rYoTsTbUl83taR-X-STbXEG8PcyZBOAYt8p-K6g88_ocKKj7m34huokusP9GVoQ&usqp=CAU",
  imageWidth: 250,
  imageHeight:250,
  imageAlt: "Error Image",
  confirmButtonText: "Ok",
  width: 600,

  padding: "1em",
  color: "#716add",
  backdrop: `
    rgba(0,0,123,0.4)
    left top
    no-repeat
  `
});
  // background: "#fff url(https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQOlG-YWi2Gof5M7abNC8ufSGhzjiZRGlVSzA&s)",
}

const router=useRouter();

  const handleLogin= async(e)=>{
    e.preventDefault();
    
    const params=new URLSearchParams();
    params.append("username",username);
    params.append("password",password);
  try{
    const response = await axios.post("http://127.0.0.1:8000/login", { username, password }, {
  headers: { "Content-Type": "application/json" },
});

   if (response.status===200){
      setMessage(`Login success! Token: ${response.data.access_token}`);
    router.push("/predict");
   }

  }
  
catch(err) {
  if (err.response) {
    const detail = err.response.data.detail;

    if (Array.isArray(detail)) {
      setMessage(detail.map(d => d.msg).join(", "));
    } else {
      setMessage(detail || "Login failed");
    }
  } else {
    setMessage("Network error");
  }
}


  };

  




  return (
    <div className="flex min-h-full flex-col justify-center px-6 py-12 lg:px-8">

  <div className="mt-35 sm:mx-auto sm:w-full sm:max-w-sm">
    <form onSubmit={handleLogin}  method="POST" className="space-y-6">
      <div>
        <label htmlFor="username" className="block text-sm/6 font-medium text-gray-100">username: </label>
        <div className="mt-2">
          <input id="username" type="email" 
            value={username}  onChange={(e) => setUsername(e.target.value)}
          name="username" required autoComplete="username" className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
        </div>
      </div>


      <div>
        <div className="flex items-center justify-between">
          <label htmlFor="password" 
          className="block text-sm/6 font-medium text-gray-100">Password: </label>
         
        </div>
        <div className="mt-2">
          <input id="password"
        value={password}  onChange={(e) => setPassword(e.target.value)}
        type="password" name="password" 
        required autoComplete="current-password" className="block w-full rounded-md bg-white/5 px-3 py-1.5 text-base text-white outline-1 -outline-offset-1 outline-white/10 placeholder:text-gray-500 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-500 sm:text-sm/6" />
        </div>
      </div>

      <div>
        <button type="submit" className="flex w-full justify-center rounded-md bg-indigo-500 px-3 py-1.5 text-sm/6 font-semibold text-white hover:bg-indigo-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-500">Sign in</button>
      </div>
            {message && <p>{message}</p>}
    </form>
  </div>
</div>
  )
}

export default page
