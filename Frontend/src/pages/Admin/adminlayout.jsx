import { Link, Outlet } from "react-router-dom";

function Adminlayout  (){
    return (
        <div>
        <h1>Admin Layout</h1>
        <nav>
         <Link to={"/admindashboard"}>Dashboard</Link><br></br>
         <Link to={"/adminuserdetails"}>User Details</Link><br></br>
         <Link to={"/adminsettings"}>Settings</Link><br></br>
        </nav>
        <Outlet />
        
        
        </div>
    )
}
export default Adminlayout;