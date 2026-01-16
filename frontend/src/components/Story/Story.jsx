// import React from "react";
// import "./Story.css";

// const Story = () => {
//   const users = [
//     {
//       id: 1,
//       name: "Zehra Alwani",
//       img: "https://scontent.fkhi21-1.fna.fbcdn.net/v/t39.30808-6/469606966_122247024278017118_461325984082605333_n.jpg?stp=dst-jpg_s720x720_tt6&_nc_cat=107&ccb=1-7&_nc_sid=aa7b47&_nc_ohc=1LECS1rztycQ7kNvgHyZv9W&_nc_zt=23&_nc_ht=scontent.fkhi21-1.fna&_nc_gid=Ae2p-V0OFZNRT9biYmx4vZL&oh=00_AYB-mofz2FOOT3j8-aj4OAyXjaqC1GNG76IO3v9H42-gmw&oe=6764F84B"
//     },
//     {
//       id: 2,
//       name: "John Doe",
//       img: "https://scontent.fkhi21-1.fna.fbcdn.net/v/t39.30808-6/470222254_923042716627189_6692011034344862061_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=1&ccb=1-7&_nc_sid=833d8c&_nc_ohc=nLbgc8ciJRcQ7kNvgHTG9Rp&_nc_zt=23&_nc_ht=scontent.fkhi21-1.fna&_nc_gid=AjcLsOKSk-fusjfeQkvaOl8&oh=00_AYBi2Uc559oU4LzBUuLhwZVyS4lZoy4u5THqBsjK4rIoJg&oe=6764D010"
//     },
//     {
//       id: 3,
//       name: "Jane Smith",
//       img: "https://scontent.fkhi21-1.fna.fbcdn.net/v/t39.30808-6/469551349_122176708238247723_1725201109742173648_n.jpg?stp=dst-jpg_s600x600_tt6&_nc_cat=100&ccb=1-7&_nc_sid=aa7b47&_nc_ohc=Znjgl1a-FtYQ7kNvgHmL4qg&_nc_zt=23&_nc_ht=scontent.fkhi21-1.fna&_nc_gid=AAKPyZo8qO9ZjrsCIDUHJzp&oh=00_AYA1b65FJeRFDxvMv6BFZqO870eWOE4_9KDN-vUuH1ZULw&oe=6764E29B"
//     },
//     {
//       id: 4,
//       name: "Michael Brown",
//       img: "https://scontent.fkhi21-1.fna.fbcdn.net/v/t39.30808-6/469482972_591170123308265_7811051558129689741_n.jpg?stp=dst-jpg_s640x640_tt6&_nc_cat=1&ccb=1-7&_nc_sid=833d8c&_nc_ohc=XESiMlkv99MQ7kNvgFZe9Tz&_nc_zt=23&_nc_ht=scontent.fkhi21-1.fna&_nc_gid=AAKPyZo8qO9ZjrsCIDUHJzp&oh=00_AYA8EWpNo03j1g7cFkN8nSRLyA_xPv76MPf7M7hBrQmKNA&oe=6764D083"
//     },
//     {
//       id: 5,
//       name: "Sarah Johnson",
//       img: "https://scontent.fkhi21-1.fna.fbcdn.net/v/t39.30808-6/470200585_586162384017154_1969457028547881655_n.jpg?stp=dst-jpg_p526x296_tt6&_nc_cat=110&ccb=1-7&_nc_sid=833d8c&_nc_ohc=zWuoi88PYO0Q7kNvgG6IYQv&_nc_zt=23&_nc_ht=scontent.fkhi21-1.fna&_nc_gid=AehAidxZxKnox9w2HrijF63&oh=00_AYCaiy6gb0h_QkpIj_WgYl2HxALtoSyODG57W3HxXe1zVw&oe=6764D7FF"
//     }
//   ];

//   return (
//     <div className="story-container">
//       {/* User's profile story with add functionality */}
//       <div className="story-card add-story">
//         <div className="add-story-wrapper">
//           <img
//             className="story-img"
//             src="https://via.placeholder.com/100"
//             alt="Your Profile"
//           />
//           <div className="add-icon">+</div>
//         </div>
//         <p className="story-name">Your Story</p>
//       </div>

//       {/* Other users' stories */}
//       {users.map((user) => (
//         <div className="story-card" key={user.id}>
//           <img className="story-img" src={user.img} alt={user.name} />
//           <p className="story-name">{user.name}</p>
//         </div>
//       ))}
//     </div>
//   );
// };

// // export default Story;
// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import "./Story.css";

// const Story = () => {
//   const [stories, setStories] = useState([]);
//   const [isLoading, setIsLoading] = useState(true);

//   useEffect(() => {
//     const fetchStories = async () => {
//       try {
//         const response = await axios.get("http://localhost:4000/api/story/getStoriesOfU&F", { withCredentials: true });
//         setStories(response.data);
//         setIsLoading(false);
//       } catch (error) {
//         console.error("Error fetching stories:", error);
//       }
//     };

//     fetchStories();
//   }, []);

//   const handleFileUpload = async (e) => {
//     const file = e.target.files[0];
//     if (!file) return;

//     const formData = new FormData();
//     formData.append("file", file);

//     try {
//       await axios.post("http://localhost:4000/api/story/createStory", formData, {
//         headers: { "Content-Type": "multipart/form-data" },
//         withCredentials: true,
//       });
//       alert("Story uploaded successfully!");
//       window.location.reload(); // Reload to fetch updated stories
//     } catch (error) {
//       console.error("Error uploading story:", error);
//     }
//   };

//   return (
//     <div className="story-container">
//       {/* User's profile story with add functionality */}
//       <div className="story-card add-story">
//         <div className="add-story-wrapper">
//           <label htmlFor="story-upload">
//             <img
//               className="story-img"
//               src="https://via.placeholder.com/100"
//               alt="Your Profile"
//             />
//             <div className="add-icon">+</div>
//           </label>
//           <input
//             type="file"
//             id="story-upload"
//             style={{ display: "none" }}
//             onChange={handleFileUpload}
//           />
//         </div>
//         <p className="story-name">Your Story</p>
//       </div>

//       {/* Other users' stories */}
//       {isLoading ? (
//         <p>Loading stories...</p>
//       ) : (
//         stories.map((story) => (
//           <div className="story-card" key={story.storyId}>
//             <img className="story-img" src={`http://localhost:4000/uploads/${story.StoryImage}`} alt={`Story of ${story.UserName}`} />
//             <p className="story-name">{story.UserName}</p>
//           </div>
//         ))
//       )}
//     </div>
//   );
// };

// export default Story;import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Story.css";
import { useState,useEffect } from "react";

const Story = () => {
  const [stories, setStories] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState(null);

  // Fetch stories from the backend
  useEffect(() => {
    const fetchStories = async () => {
      try {
        const response = await axios.get("http://localhost:4000/api/story/getStoriesOfU&F", { withCredentials: true });
        setStories(response.data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching stories:", error);
        setIsLoading(false);
      }
    };

    fetchStories();
  }, []);

  // Handle file selection
  const handleFileSelect = (e) => {
    const file = e.target.files[0];
    if (file) {
      setSelectedFile(file);
      setPreview(URL.createObjectURL(file)); // Create a preview URL for the file
    }
  };

  // Handle file upload
  const handleFileUpload = async () => {
    if (!selectedFile) {
      alert("Please select an image to upload.");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      await axios.post("http://localhost:4000/api/story/createStory", formData, {
        headers: { "Content-Type": "multipart/form-data" },
        withCredentials: true,
      });

      alert("Story uploaded successfully!");
      setSelectedFile(null);
      setPreview(null);
      fetchStories();
      //window.location.reload(); // Reload to fetch updated stories
    } catch (error) {
      console.error("Error uploading story:", error);
      alert("Failed to upload story. Please try again.");
    }
  };

  return (
    <div className="story-container">
      {/* User's profile story with add functionality */}
      <div className="story-card add-story">
        <div className="add-story-wrapper">
          {preview ? (
            <div className="story-preview">
              <img className="story-img" src={preview} alt="Story Preview" />
              <button className="upload-btn" onClick={handleFileUpload}>
                Submit Story
              </button>
            </div>
          ) : (
            <>
              <label htmlFor="story-upload">
                <img
                  className="story-img"
                  src="https://via.placeholder.com/100"
                  alt="Your Profile"
                />
                <div className="add-icon">+</div>
              </label>
              <input
                type="file"
                id="story-upload"
                style={{ display: "none" }}
                onChange={handleFileSelect}
              />
            </>
          )}
        </div>
        <p className="story-name">Your Story</p>
      </div>

      {/* Display friends' stories */}
      {isLoading ? (
        <p>Loading stories...</p>
      ) : stories.length === 0 ? (
        <p>No stories available from friends.</p>
      ) : (
        stories.map((story) => (
          <div className="story-card" key={story.storyId}>
            <img className="story-img" src={`http://localhost:4000/uploads/${story.StoryImage}`} alt={`Story of ${story.UserName}`} />
            <p className="story-name">{story.UserName}</p>
          </div>
        ))
      )}
    </div>
  );
};

export default Story;
