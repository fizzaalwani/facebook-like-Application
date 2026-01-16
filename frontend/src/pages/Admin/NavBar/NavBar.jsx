import React, { createContext, useContext } from "react";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import HomeIcon from "@mui/icons-material/Home";
import Person2Icon from "@mui/icons-material/Person2";

import LogoutIcon from '@mui/icons-material/Logout';
import axios from "axios";
import "./NavBar.css";
import { useNavigate } from "react-router-dom";

const NavBar = () => {
    const navigate=useNavigate();

    const handleLogout = async () => {
      // Call the backend to log the user out
      await axios.post('http://localhost:4000/api/admin/logout', {}, { withCredentials: true });
      
      // Clear localStorage
      localStorage.removeItem('user');
      
      // Redirect to login page
      navigate('/login');
    };
  return (
    <div className="navbar">
      {/* Left Section */}
      <div className="navbar-left">
        <FacebookOutlinedIcon className="facebook-icon" />
      </div>

     

      {/* Right Section */}
      <div className="navbar-right">
      <div className="profile-info">
        <span>Admin</span>
        </div>
        <LogoutIcon className="icon" onClick={handleLogout}/>
       
      </div>
    </div>
  );
};

export default NavBar;
