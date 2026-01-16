import React, { useContext, useState } from "react";
import "./LeftBar.css";
import PeopleIcon from "@mui/icons-material/People";
import HistoryIcon from "@mui/icons-material/History";
import BookmarkIcon from "@mui/icons-material/Bookmark";
import GroupsIcon from "@mui/icons-material/Groups";
import SmartDisplayIcon from "@mui/icons-material/SmartDisplay";
import StorefrontIcon from "@mui/icons-material/Storefront";
import DynamicFeedIcon from "@mui/icons-material/DynamicFeed";
import EventIcon from "@mui/icons-material/Event";
import AdsClickIcon from "@mui/icons-material/AdsClick";
import VolunteerActivismIcon from "@mui/icons-material/VolunteerActivism";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AccountCircleIcon from "@mui/icons-material/AccountCircle";
import { AuthContext } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import axios from "axios";

const LeftBar = () => {

  const navigate=useNavigate();
  let {currentUser,setCurrentUser}=useContext(AuthContext);

  
    const handleDelete = () => {
      const confirmDelete = window.confirm("Are you sure you want to delete your account?");
      if (confirmDelete) {
        deleteAccount();
      }
    }
    const deleteAccount = async () => {
      try {
        // Send request to backend to delete the account
        await axios.post(`http://localhost:4000/api/users/deleteAccount/${currentUser.UserID}`,{}, {
          withCredentials: true,
        });
    
        // Clear localStorage
        localStorage.removeItem("user");
    
        // Update context state to null (log the user out)
        setCurrentUser(null);
        navigate('/register')
    
        // Optionally, you can also redirect the user to the login page (e.g., using `useHistory` or `useNavigate`)
        // history.push("/login");
      } catch (error) {
        console.error("Error deleting account:", error);
        alert("There was an error deleting your account. Please try again later.");
      }
    };
    
 

  return (
    <div className="leftbar">
    

      {/* Profile */}
      <Link to={`/profile/${currentUser.UserID}`}  style={{textDecoration:"none"}}>
      <div className="leftbar-item">
        <AccountCircleIcon className="icon" />
        <span>{currentUser.UserName}</span>
      </div></Link>
     

      {/* Menu Items */}
      <div className="leftbar-menu">
        <div className="leftbar-item " onClick={handleDelete}>
          <PeopleIcon className="icon" />
          <span>Delete Account</span>
        </div>
        <div className="leftbar-item">
          <HistoryIcon className="icon" />
          <span>Memories</span>
        </div>
        <div className="leftbar-item">
          <BookmarkIcon className="icon" />
          <span>Saved</span>
        </div>
        <div className="leftbar-item">
          <GroupsIcon className="icon" />
          <span>Groups</span>
        </div>
        <div className="leftbar-item">
          <SmartDisplayIcon className="icon" />
          <span>Video</span>
        </div>
        <div className="leftbar-item">
          <StorefrontIcon className="icon" />
          <span>Marketplace</span>
        </div>
        <div className="leftbar-item">
          <DynamicFeedIcon className="icon" />
          <span>Feeds</span>
        </div>
        <div className="leftbar-item">
          <EventIcon className="icon" />
          <span>Events</span>
        </div>
        <div className="leftbar-item">
          <AdsClickIcon className="icon" />
          <span>Ads Manager</span>
        </div>
        <div className="leftbar-item">
          <VolunteerActivismIcon className="icon" />
          <span>Fundraisers</span>
        </div>
        <div className="leftbar-item">
          <ExpandMoreIcon className="icon" />
          <span>See more</span>
        </div>
      </div>
    </div>
  );
};

export default LeftBar;
