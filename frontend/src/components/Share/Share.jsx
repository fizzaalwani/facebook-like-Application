import React, { useContext, useState } from "react";
import "./Share.css"; 
import { AuthContext } from "../../context/authContext"; 
import { ToastContainer, toast } from 'react-toastify'; 
import axios from 'axios'; 
import { PostContext } from "../../context/PostContext";
import ImageIcon from '@mui/icons-material/Image';

const Share = () => {
  const { currentUser } = useContext(AuthContext); 
  const { addPost } = useContext(PostContext); 
  const [content, setContent] = useState(''); 
  const [file, setFile] = useState(null); 
  const [postInfo, setPostInfo] = useState({
    content: '',
    file: null,
  });

  // Toast notification
  const notify = (msg) => toast(msg);

  // Handle content change
  const handleChange = (e) => {
    setContent(e.target.value);
    setPostInfo((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  // Handle file upload
  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    setFile(selectedFile);
    setPostInfo((prev) => ({ ...prev, file: selectedFile }));
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (!content.trim() && !file) {
        notify("Post not uploaded. Please add content.");
        return;
      }

      // Prepare form data for file and content
      const formData = new FormData();
      formData.append("content", content);
      if (file) formData.append("file", file);

      // Send POST request
      const response = await axios.post(
        "http://localhost:4000/api/posts/addPost",
        formData,
        { withCredentials: true } // Sends cookies with the request
      );

      notify("Post uploaded successfully");
      addPost(postInfo,currentUser.UserID);
      setContent(''); // Clear input
      setFile(null); // Clear file input
      setPostInfo({
        content: '',
        file: null,
      });
    } catch (err) {
      console.error("Error creating post:", err);
      notify("Error creating post. Please try again.");
    }
  };

  return (
    <div className="share-container">
      {/* Profile Image and Input */}
      <div className="share-top-section">
        <img
         src={currentUser.UserProfilePic ? `http://localhost:4000/uploads/${currentUser.UserProfilePic}` : "https://via.placeholder.com/800x400"}
         
          alt="profile"
          className="profile-image"
        />
        <input
          type="text"
          placeholder={`What's on your mind, ${currentUser.UserName}?`}
          className="share-input"
          name="content"
          value={content}
          onChange={handleChange}
        />   {/* Display the selected image */}
        {file && (
        <img
          src={URL.createObjectURL(file)}
          alt="selected-file"
          className="file-display"
        />
      )}
      </div>

  <hr />
      

      {/* Bottom Section: Add Image and Share Button */}
      <div className="share-bottom-section">
        {/* Add Image Button */}
        <label htmlFor="file-upload" className="add-image-btn">
          <p>Add Image</p>
          <ImageIcon/>
       
        </label>
        <input
          type="file"
          id="file-upload"
          className="share-input-file"
          name="file"
          onChange={handleFileChange}
        />

        {/* Share Button */}
        <button className="share-main-button" onClick={handleSubmit}>
          Share
        </button>
      </div>

      <ToastContainer />
    </div>
  );
};

export default Share;
