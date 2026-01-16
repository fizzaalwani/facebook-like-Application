import React, { useContext, useState, useEffect } from "react";
import "./Posts.css";
import { FavoriteBorder, ChatBubbleOutline, ShareOutlined } from "@mui/icons-material"; // MUI icons
import ChatBubbleIcon from '@mui/icons-material/ChatBubble';
import FavoriteIcon from '@mui/icons-material/Favorite';
import Comment from "../Comments/Comment";
import { Link } from "react-router-dom";
import { AuthContext } from "../../context/authContext";
import { PostContext } from "../../context/PostContext";

const Posts = ({userId}) => {
  const { currentUser } = useContext(AuthContext);
  const { posts, setPosts, fetchPosts,  likePost, unlikePost,loading, error,handleDeletePost } = useContext(PostContext);
  const [likedPosts, setLikedPosts] = useState(new Set());
  const [commentsVisibility, setCommentsVisibility] = useState({});

  // Fetch posts from the API
  useEffect(() => {
    const fetchData = async () => {
      await fetchPosts(userId);
      const initialVisibility = {};
      posts.forEach((post) => {
        initialVisibility[post.PostID] = false;
      });
      setCommentsVisibility(initialVisibility);
    };
    fetchData();
  }, [userId]);
   // Empty dependency array means this runs once when the component mounts
  
  // Handle comment visibility toggle for each post
  const toggleComments = (postId) => {
    console.log("Toggle button clicked for post:", postId);
    setCommentsVisibility((prev) => ({
      ...prev,
      [postId]: !prev[postId],
    }));
  };
  const handleLikeClick = (postId) => {
    if (likedPosts.has(postId)) {
      // If the post is already liked by the user, remove the like
      unlikePost(postId);
      setLikedPosts((prev) => {
        const newLikedPosts = new Set(prev);
        newLikedPosts.delete(postId);
        return newLikedPosts;
      });
    } else {
      // Otherwise, add the like
      likePost(postId);
      setLikedPosts((prev) => new Set(prev).add(postId));
    }
  };


  if (loading) return <div>Loading...</div>;
  if (error) return <div>{error}</div>;
  if (posts.length === 0) return <div>No posts available.</div>;
  

  return (
    <div className="posts-container">
      {posts.map((post) => (
        <div className="post-card" key={post.PostID}>
          {/* Top Section: Profile */}
          <div className="post-header">
          <img
  src={post.UserProfilePic ? `http://localhost:4000/uploads/${post.UserProfilePic}` : "https://via.placeholder.com/150"}
  alt={``}
  className="profile-pic"
/>

            <Link to={`/profile/${post.UserID}`} style={{ textDecoration: "none" }}>
              <div className="post-user-details">
                <h4 className="post-user-name">{post.UserName}</h4>
                <p className="post-time">{post.TimeStamp}</p>
              </div>
            </Link>
          </div>

          {/* Description */}
          <p className="post-desc">{post.Content}</p>

          {/* Post Image */}
          {post.PostImg && <img src={`http://localhost:4000/uploads/${post.PostImg}`} alt="Post" className="post-image" />}


 {/* Statistics Section: Likes and Comments Count */}
        <div className="post-stats">
            <div className="likes-count">
              {post.LikeCount > 0 ? 
              <>
              <FavoriteIcon style={{fontSize:"12px",alignSelf:"center"}}/>
              {post.LikeCount} 
              </>
              :
               ""}
            </div>
            <div className="comments-count">
              {post.CommentCount > 0 ? `${post.CommentCount} Comments` : ""}
            </div>
          </div>

          {/* Like, Comment, Share */}
          <div className="post-actions">
          <div className="action-item" onClick={() => handleLikeClick(post.PostID)}>
              {likedPosts.has(post.PostID) ? <FavoriteIcon style={{ color: "red" }} /> : <FavoriteBorder />}
              Like
            </div>
            <div
              className="action-item"
              onClick={() => toggleComments(post.PostID)} 
            >
              <ChatBubbleOutline /> Comment
            </div>
            {/* <div className="action-item">
              <ShareOutlined /> Share
            </div> */}
            {currentUser.UserID === post.UserID && (
              <div className="action-item" onClick={() => handleDeletePost(post)}>
                Delete
              </div>
            )}
          </div>

          {/* Comments Section */}
          {commentsVisibility[post.PostID] && <Comment postId={post.PostID} />}
        </div>
      ))}
    </div>
  );
};

export default Posts;
