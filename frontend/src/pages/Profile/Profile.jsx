import React, { useContext } from "react";
import Posts from "../../components/Posts/Posts";
import {  useLocation} from "react-router-dom";
import { useState,useEffect } from "react";
import axios from "axios";
import { AuthContext } from "../../context/authContext";
import { useNavigate } from "react-router-dom";
import Update from "../Update/Update";
import './Profile.css'

const Profile = () => {

  const navigate = useNavigate();
  let {currentUser}=useContext(AuthContext)
  const profileId=useLocation().pathname.split('/')[2];
  const [isFollower,setIsFollower]=useState(null);
  const [showUpdate, setShowUpdate] = useState(false);
  const [userInfo, setUserInfo] = useState(null); 
  const [loading, setLoading] = useState(true);   

   useEffect(() => {

    const fetchUserInfo = async () => {
      try {
        // Get user info
        const response = await axios(`http://localhost:4000/api/users/find/${profileId}`, {
          withCredentials: true,
        });

        // Get follow status
        const followStatus = await axios(`http://localhost:4000/api/relationships/findFollower/${profileId}`, {
          withCredentials: true,
        });


        console.log("Response : ", response.data[0])
        console.log('Current User Email:', currentUser.UserEmail);

        if (response.data && response.data[0]) {
          setUserInfo(response.data[0]); // Assuming response is an array and the user info is at index 0
          setIsFollower(followStatus.data ? followStatus.data[0]?.FollowedUserID : null);
        } else {
          setError("User not found"); // Handle case when user info is not found
        }
        setLoading(false);
        console.log("User Info ",userInfo)
      } catch (error) {
        console.error("Error fetching user data:", error);
        setLoading(false);
      }
    };
    

    fetchUserInfo();
  }, [profileId]);



  const handleUpdateClick = () => {
    console.log("Before setting showUpdate:", showUpdate);  // log current state
    setShowUpdate(true);
    console.log("After setting showUpdate:", showUpdate);
    
  };

  const handleUpdateSuccess = () => {
    // Optionally refresh the profile or handle update success here
    setUserInfo({ ...userInfo }); // Trigger re-fetch or re-render
  };


  const handleFollowToggle = async () => {
    try {
      if (isFollower == profileId) {
        // Unfollow user
        await axios.post(`http://localhost:4000/api/relationships/unfollowUser/${profileId}`, {}, { withCredentials: true });
        setIsFollower(null); // Unset follow state
      } else {
        // Follow user
        await axios.post(`http://localhost:4000/api/relationships/followUser/${profileId}`, {}, { withCredentials: true });
        setIsFollower(profileId); // Set follow state
      }
    } catch (error) {
      console.error("Error toggling follow status:", error);
    }
  };

  if (loading) return <p>Loading user info...</p>;
  if (!userInfo) return <p>User not found</p>;

  return (
    <div className="profile-page profile">
      {/* Background Image */}
      <div className="profile-background">
        <img
          // Check if UserBGPic is available, otherwise use default background
          src={userInfo.UserBGPic ? `http://localhost:4000/uploads/${userInfo.UserBGPic}` : "https://via.placeholder.com/800x400"}
          alt="background"
          className="background-img"
        />
      </div>


      {/* Profile Info Section */}
      <div className="profile-info">
        <div className="profile-pic-container">
        <img
  src={userInfo.UserProfilePic ? `http://localhost:4000/uploads/${userInfo.UserProfilePic}` : "https://via.placeholder.com/150"}
  alt="Profile"
  className="profile-pic"
/>
        </div>

        {/* User Info */}
        <div className="user-info">
          <h2 className="profile-username">{userInfo.UserName}</h2>
          <p className="profile-user-id">{userInfo.UserEmail}</p>
          <p className="profile-time">{`Joined ${userInfo.DateOfJoining}`}</p>
          <p className="profile-bio">{userInfo.UserBio ? `User Bio: ${userInfo.UserBio
}` : ''}</p>
      
          <button 
          className="follow-btn" 
           onClick={() => {
    if (currentUser.UserID == profileId) {
      handleUpdateClick(); // Toggle the update form
    } else {
      handleFollowToggle(); // Toggle follow/unfollow for others
    }
  }}>
          {
            currentUser.UserID==profileId ? "Update":
            <>
            {
              
            (isFollower== profileId) ? 'Following':'Follow'
            }
            </>
          }
        </button>
      </div>
        </div>

     
       
      <Posts userId={profileId}/>
      {showUpdate && (
        <Update
          userInfo={userInfo}
          onUpdateSuccess={handleUpdateSuccess}
          setShowUpdate={setShowUpdate}
        />
      )}
    </div>
  );
};

export default Profile;