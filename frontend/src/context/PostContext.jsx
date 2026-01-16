import React, { createContext, useState } from "react";
import axios from 'axios'
// Create Post Context
export const PostContext = createContext();

// PostProvider will provide the context to its children
export const PostContextProvider = ({ children }) => {
  const [posts, setPosts] = useState([]); // State to hold the posts
  const [users, setUsers] = useState([]);
  const [onlineFriends, setOnlineFriends] = useState([]);
  const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);

   
  const fetchPosts = async (userId) => {
    try {
      setLoading(true);
      const url = userId
        ? `http://localhost:4000/api/posts/${userId}`
        : `http://localhost:4000/api/posts/`;
      const response = await axios.get(url, { withCredentials: true });
  
      const { posts = [], message } = response.data; // Default to an empty array if no posts
      console.log("Fetched posts :",response.data); // Log the message for debugging or future use
      setPosts(posts);
    } catch (err) {
      console.error("Error fetching posts:", err);
      setError("Failed to fetch posts. Please try again.");
    } finally {
      setLoading(false);
    }
  };
  
  
  // Function to add a post to the posts array
  const addPost = (post,userId) => {
    console.log("User ID:",userId)
    setPosts((prevPosts) => [...prevPosts, post]);
    fetchPosts();
  };
 
   const handleDeletePost = async (post) => {
    try {
      console.log(post.PostID)
      const response = await axios.delete(`http://localhost:4000/api/posts/delete/${post.PostID}`, {
       withCredentials:true// Send current user ID to backend
      });
      fetchPosts(post.UserID);
  
      // if (response.status === 200) {
        // Remove the deleted post from the local state
        // setPosts((prevPosts) => prevPosts.filter((posts) => posts !== post));
        alert('Post deleted successfully!');
      // }
    } catch (error) {
      console.error('Error deleting post:', error);
      alert('Failed to delete post.');
    }
  };
  

  const likePost = async (postId) => {
    try {
      const response = await axios.post(`http://localhost:4000/api/likes/addLike/${postId}`, {}, { withCredentials: true });
      if (response.status === 200) {
        // Update the like count in the local state
        setPosts((prevPosts) =>
          prevPosts.map((post) =>
            post.PostID === postId
              ? { ...post, LikeCount: post.LikeCount + 1 }
              : post
          )
        );
      }
    } catch (error) {
      console.error("Error liking the post", error);
    }
  };

  // Function to remove like from a post
  const unlikePost = async (postId) => {
    try {
      const response = await axios.post(`http://localhost:4000/api/likes/removeLike/${postId}`, {}, { withCredentials: true });
      if (response.status === 200) {
        // Update the like count in the local state
        setPosts((prevPosts) =>
          prevPosts.map((post) =>
            post.PostID === postId
              ? { ...post, LikeCount: post.LikeCount - 1 }
              : post
          )
        );
      }
    } catch (error) {
      console.error("Error unliking the post", error);
    }
  };


  const fetchUsers = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:4000/api/users/getAllUsers", {
        withCredentials: true,
      });
      setUsers(response.data.users || []); // Set users data
    } catch (err) {
      console.error("Error fetching users:", err);
      setError("Failed to fetch users. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  const fetchOnlineFriends = async () => {
    try {
      setLoading(true);
      const response = await axios.get("http://localhost:4000/api/users/getFriends", { withCredentials: true });
      setOnlineFriends(response.data.friends || []); // Assuming API returns the online friends list
    } catch (err) {
      console.error("Error fetching online friends:", err);
      setError("Failed to fetch online friends. Please try again.");
    } finally {
      setLoading(false);
    }
  };



  return (
    <PostContext.Provider value={{setPosts,posts, addPost,likePost, unlikePost,fetchPosts,loading,error,setLoading,users,fetchUsers,onlineFriends, fetchOnlineFriends,handleDeletePost}}>
      {children}
    </PostContext.Provider>
  );
};


