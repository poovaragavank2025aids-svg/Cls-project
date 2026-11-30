import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../components/api";
function Login(){
      //const[email, setEmail] = useState("");
  //const[password, setPassword] = useState("");
      const location=useLocation();
  const navigate=useNavigate();
  const [logindata,setLogindata]=useState({
    email:"",
    password:""
  })
  function handleChange (e) {

    e.preventDefault();
    setLogindata({...logindata,
      [e.target.name]:e.target.value})
  }

  const handleSubmit=async(Event)=>{
    Event.preventDefault();
   try{
    const response= await API.post("/api/users/login",logindata)
    if (response.data.success===true){
      alert("login success");
      navigate("/dashboard",{state:response.data.user})

    }

   }catch(error){
    console.log(error.response.data)
   }


  }


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>Username</label><br/>
        <input type="text" placeholder="Enter username"  name="username" onChange={handleChange}/><br/><br/>
        <label>Password</label><br/>
        <input type="password" placeholder="Enter password"  name="password" onChange={handleChange}/><br/><br/>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default Login