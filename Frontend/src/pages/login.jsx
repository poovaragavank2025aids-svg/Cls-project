import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import API from '../components/api'

function Login() {

    //const [email, setEmail] = useState("")
    //const [password, setPassword] = useState("")

    const navigate = useNavigate()

    const[logindata,setLogindata] = useState({
        email:"",
        password:""
    })
    const location = useLocation()
    const registerdata = location.state

    function handleChange(e){
        e.preventDefault();
        setLogindata({
            ...logindata,
            [e.target.name]:e.target.value
        })
    }

    const handleSubmit = async (event) => {
        event.preventDefault();
        try{
           const response = await API.post("/api/users/login", logindata)
           if(response.data.success === true){
               alert("login success");
             navigate("/dashboard",{state: response.user.data})
           }
       } catch(error){
         console.log(error.response.data);
      }
    };



  return (
    <div>
      <form onSubmit={handleSubmit}>
        <label>email</label><br/>
        <input type="email" placeholder="Enter email"  name="email" onChange={handleChange}/><br/><br/>
        <label>Password</label><br/>
        <input type="password" placeholder="Enter password"  name="password" onChange={handleChange}/><br/><br/>
        <button type="submit">Submit</button>
      </form>
    </div>
  )
}

export default Login