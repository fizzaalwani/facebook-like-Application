// import React, { useState } from 'react';
// import CloseIcon from '@mui/icons-material/Close';
// import axios from 'axios';
// import './Update.css';

// const Update = ({ userInfo, onUpdateSuccess, setShowUpdate }) => {
//   if (!userInfo) {
//     return <div>User info is missing.</div>;
//   }

//   const [email, setEmail] = useState(userInfo.UserEmail || '');  
//   const [phoneNo, setPhoneNo] = useState(userInfo.UserPhoneNo || '');  
//   const [bio, setBio] = useState(userInfo.UserBio || '');  
//   const [profilePic, setProfilePic] = useState(null);  
//   const [bgPic, setBgPic] = useState(null);  
//   const [gender, setGender] = useState(userInfo.Gender || '');  
//   const [loading, setLoading] = useState(false);

//   const handleUpdate = async () => {
//     setLoading(true);

//     try {
//       // Create a FormData object for file uploads
//       const formData = new FormData();
//       formData.append('UserEmail', email || userInfo.UserEmail); // Default to existing email if empty
//       formData.append('Gender', gender || userInfo.Gender); // Default to existing gender if empty
//       formData.append('UserPhoneNo', phoneNo || userInfo.UserPhoneNo); // Default to existing phone number if empty
//       formData.append('UserBio', bio || userInfo.UserBio); // Default to existing bio if empty
//       if (profilePic) formData.append('UserProfilePic', profilePic); // Only append if file is selected
//       if (bgPic) formData.append('UserBGPic', bgPic); // Only append if file is selected

//       // Send a PUT request to update user data
//       const response = await axios.put(`http://localhost:4000/api/users/update`, formData, {
//         headers: {
//           'Content-Type': 'multipart/form-data', // Inform the backend about file upload
//         },
//         withCredentials: true, // Include cookies (for token authentication)
//       });

//       alert('User info updated successfully!');
//       if (onUpdateSuccess) onUpdateSuccess(response.data); // Notify parent component on success
//       setShowUpdate(false); // Close the update form

//     } catch (error) {
//       console.error('Error updating user data:', error);
//       alert('Failed to update user info.');
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="update-container">
//       <span className="close" onClick={() => setShowUpdate(false)}>
//         <CloseIcon />
//       </span>
//       <h3>Update Profile</h3>
//       <form onSubmit={(e) => e.preventDefault()}>
//         <div>
//           <label>Email:</label>
//           <input
//             type="email"
//             value={email}
//             onChange={(e) => setEmail(e.target.value)}
//           />
//         </div>
//         <div>
//           <label>Gender:</label>
//           <select value={gender} onChange={(e) => setGender(e.target.value)}>
//             <option value="M">Male</option>
//             <option value="F">Female</option>
//           </select>
//         </div>
//         <div>
//           <label>Phone No:</label>
//           <input
//             type="text"
//             value={phoneNo}
//             onChange={(e) => setPhoneNo(e.target.value)}
//           />
//         </div>
//         <div>
//           <label>Bio:</label>
//           <textarea
//             value={bio}
//             onChange={(e) => setBio(e.target.value)}
//           />
//         </div>
//         <div>
//           <label>Profile Pic:</label>
//           <input
//             type="file"
//             onChange={(e) => setProfilePic(e.target.files[0])}
//           />
//         </div>
//         <div>
//           <label>Background Pic:</label>
//           <input
//             type="file"
//             onChange={(e) => setBgPic(e.target.files[0])}
//           />
//         </div>
//         <button type="button" onClick={handleUpdate} disabled={loading}>
//           {loading ? 'Updating...' : 'Update Info'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Update;

import React, { useState, useContext } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import axios from 'axios';
import './Update.css';
import { AuthContext } from '../../context/authContext'; // Adjust path as necessary

const Update = ({ userInfo, onUpdateSuccess, setShowUpdate }) => {
  const { setCurrentUser,currentUser } = useContext(AuthContext); // Access setCurrentUser from AuthContext

  if (!userInfo) {
    return <div>User info is missing.</div>;
  }

  const [email, setEmail] = useState(userInfo.UserEmail || '');  
  const [phoneNo, setPhoneNo] = useState(userInfo.UserPhoneNo || '');  
  const [bio, setBio] = useState(userInfo.UserBio || '');  
  const [profilePic, setProfilePic] = useState(null);  
  const [bgPic, setBgPic] = useState(null);  
  const [gender, setGender] = useState(userInfo.Gender || '');  
  const [loading, setLoading] = useState(false);

  const handleUpdate = async () => {
    setLoading(true);

    try {
      // Create a FormData object for file uploads
      const formData = new FormData();
      formData.append('UserEmail', email || userInfo.UserEmail);
      formData.append('Gender', gender || userInfo.Gender);
      formData.append('UserPhoneNo', phoneNo || userInfo.UserPhoneNo);
      formData.append('UserBio', bio || userInfo.UserBio);
      if (profilePic) formData.append('UserProfilePic',profilePic);
      if (bgPic) formData.append('UserBGPic',bgPic);

      // Send a PUT request to update user data
      const response = await axios.put(`http://localhost:4000/api/users/update`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        withCredentials: true,
      });

      alert('User info updated successfully!');
      
      // Update AuthContext and local storage
      console.log(response.data)
      console.log(response.data.updatedUser)
      const updatedUser = response.data.updatedUser;
      setCurrentUser(updatedUser);
console.log("Current User",currentUser)
      if (onUpdateSuccess) onUpdateSuccess(updatedUser); 
      setShowUpdate(false); // Close the update form
    } catch (error) {
      console.error('Error updating user data:', error);
      alert('Failed to update user info.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="update-container">
      <span className="close" onClick={() => setShowUpdate(false)}>
        <CloseIcon />
      </span>
      <h3>Update Profile</h3>
      <form onSubmit={(e) => e.preventDefault()}>
        <div>
          <label>Email:</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div>
          <label>Gender:</label>
          <select value={gender} onChange={(e) => setGender(e.target.value)}>
            <option value="M">Male</option>
            <option value="F">Female</option>
          </select>
        </div>
        <div>
          <label>Phone No:</label>
          <input
            type="text"
            value={phoneNo}
            onChange={(e) => setPhoneNo(e.target.value)}
          />
        </div>
        <div>
          <label>Bio:</label>
          <textarea
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </div>
        <div>
          <label>Profile Pic:</label>
          <input
            type="file"
            onChange={(e) => setProfilePic(e.target.files[0])}
          />
        </div>
        <div>
          <label>Background Pic:</label>
          <input
            type="file"
            onChange={(e) => setBgPic(e.target.files[0])}
          />
        </div>
        <button type="button" onClick={handleUpdate} disabled={loading}>
          {loading ? 'Updating...' : 'Update Info'}
        </button>
      </form>
    </div>
  );
};

export default Update;

