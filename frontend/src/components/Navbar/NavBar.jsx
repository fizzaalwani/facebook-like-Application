import React, { createContext, useContext } from "react";
import FacebookOutlinedIcon from "@mui/icons-material/FacebookOutlined";
import HomeIcon from "@mui/icons-material/Home";
import Person2Icon from "@mui/icons-material/Person2";
import SearchIcon from "@mui/icons-material/Search";
import WindowIcon from "@mui/icons-material/Window";
import DarkModeIcon from '@mui/icons-material/DarkMode';
import CircleNotificationsIcon from "@mui/icons-material/CircleNotifications";
import MessageIcon from "@mui/icons-material/Message";
import {Link} from 'react-router-dom'
import LogoutIcon from '@mui/icons-material/Logout';
import "./NavBar.css";
import { AuthContext } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import axios from "axios";
const NavBar = () => {

  
  let {currentUser,setCurrentUser}=useContext(AuthContext)
  const navigate=useNavigate();

  const handleLogout=async()=>{
  await axios.post( `http://localhost:4000/api/auth/logout`,{}, { withCredentials: true });

  localStorage.removeItem('user');

  // Update the AuthContext to set currentUser to null
  setCurrentUser(null);
  navigate('/login')
  }
  return (
    <div className=" user navbar">
      {/* Left Section */}
      <div className="navbar-left">
        <Link to='/'>
        <FacebookOutlinedIcon className="facebook-icon" />
        </Link>
        <div className="search-box">
          <SearchIcon className="search-icon" />
          <input type="text" placeholder="Search Facebook" />
        </div>
      </div>

      {/* Center Section */}
      <div className="navbar-center">
        <HomeIcon className="icon active" />
        <WindowIcon className="icon" />
        <DarkModeIcon className="icon" />
      </div>

      {/* Right Section */}
      <div className="navbar-right">
        {/* <MessageIcon className="icon" />
        <CircleNotificationsIcon className="icon" /> */}
        <div className="profile-info">
          <Link to={`/profile/${currentUser.UserID}`}  style={{textDecoration:"none"}}>
          <div className="profile-icon">
          <img
            src={`http://localhost:4000/uploads/${currentUser.UserProfilePic}`}
            alt="Profile"
            className="profile-img"
          />
        </div>
          </Link>
     
        <LogoutIcon onClick={handleLogout}/>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
