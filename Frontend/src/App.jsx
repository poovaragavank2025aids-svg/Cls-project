import { BrowserRouter, Route, Routes } from "react-router-dom";
import Login from '../src/pages/login'
import Projects from "./pages/projects";
import Tasks from "./pages/tasks";
import Team from "./pages/Team";
import Client from "./pages/client";
import Dashboard from "./pages/dashboard";
import Calendar from "./pages/calendar";
import Settings from "./pages/settings";  
import Register from "./pages/register";  
import Admin from "./pages/Admin/adminlayout";
import Adminuserdetails from "./pages/Admin/adminuserdetails";
import Adminlayout from "./pages/Admin/adminlayout"; 
import Admindashboard from "./pages/Admin/admindashboard";
import Adminsettings from "./pages/Admin/adminsettings";


function App() {
  return (
    <BrowserRouter>
     <Routes>
      <Route path="/login" element={<Login/>} />
      <Route path="/projects" element={<Projects/>}/>
      <Route path="/tasks" element={<Tasks/>}/>
      <Route path="/" element={<Team/>} />
      <Route path="/client" element={<Client/>} />
      <Route path="/dashboard" element={<Dashboard/>} />
      <Route path="/calendar" element={<Calendar/>} />
      <Route path="/settings" element={<Settings/>} />
      <Route path="/register" element={<Register/>} />
      <Route path="/admin" element={<Admin/>} />
       <Route path="/adminlayout" element={<Adminlayout/>} />
       <Route path="admindashboard" element={<Admindashboard/>}/>
       <Route path="adminuserdetails" element={<Adminuserdetails/>}/>
       <Route path="adminsettings" element={<Adminsettings/>}/>
     </Routes>
    </BrowserRouter>
   
  );
}

export default App;