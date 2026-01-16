import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import DeleteIcon from '@mui/icons-material/Delete';
import './UserList.css'; 
import NavBar from '../NavBar/NavBar';

const UserList = () => {

  const notify = (msg) => toast(msg);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const response = await axios.get('http://localhost:4000/api/admin/getAllUsers'); 
        setUsers(response.data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || "An error occurred while fetching users");
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleDelete = async (userId) => {
    try {
      console.log("ueser  id :",userId)
      if (window.confirm("Are you sure you want to delete this user?")) {
        await axios.delete(`http://localhost:4000/api/admin/delete/${userId}`); 
        setUsers(users.filter(user => user.UserID !== userId));
        notify("User deleted successfully");
      }
    } catch (err) {
      notify("User could not be deleted");
      alert("Error deleting user: " + (err.response?.data?.message || err.message));
    }
  };

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="user-list-container">
      <NavBar/>
      <h1>Admin Panel</h1>
      <table className="user-list-table">
        <thead>
          <tr>
            <th>User ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Phone No</th>
            <th>DOB</th>
            <th>Date of Joining</th>
            <th>Gender</th>
            <th>Active</th>
            <th>Bio</th>
            <th>Profile Pic</th>
            <th>No. of Posts</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.map((user) => (
            <tr key={user.UserID}>
              <td>{user.UserID}</td>
              <td>{user.UserName}</td>
              <td>{user.UserEmail}</td>
              <td>{user.UserPhoneNo || "N/A"}</td>
              <td>{user.UserDOB || "N/A"}</td>
              <td>{new Date(user.DateOfJoining).toLocaleDateString()}</td>
              <td>{user.Gender === 'M' ? "Male" : "Female"}</td>
              <td>{user.IsActive ? "Yes" : "No"}</td>
              <td>{user.UserBio || "N/A"}</td>
              <td>
                {user.UserProfilePic ? (
                  <img src={user.UserProfilePic} alt="Profile" className="profile-pic" />
                ) : "N/A"}
              </td>
             
              <td>{user.NoOfPosts}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => handleDelete(user.UserID)}
                >
                  <DeleteIcon/>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <ToastContainer/>
    </div>
  );
};

export default UserList;
