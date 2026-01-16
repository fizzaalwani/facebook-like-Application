import React, { useContext, useState, useEffect } from "react";
import "./Comment.css"; // Ensure the styles are defined for the comment section
import { AuthContext } from "../../context/authContext";
import { PostContext } from "../../context/PostContext";
import axios from "axios";

const Comment = ({ postId }) => {
  const [commentInput, setCommentInput] = useState({
    postId:postId,
    content:""
  }); // For the input field
    const [comments, setComments] = useState([]);
    const [commentLoading,setCommentLoading]=useState(false)
    
  let { currentUser } = useContext(AuthContext);

  const { loading,setLoading } = useContext(PostContext);

    const fetchComments = async (postId) => {
      console.log("Current User",currentUser);
      console.log(currentUser.UserID,postId)
      setCommentLoading(true);
      try {
        const response = await axios.get(`http://localhost:4000/api/comments/${postId}`, {
          withCredentials: true,
        });
        setComments(response.data.comments || []); // Store the comments in the state
        console.log(response)
      } catch (error) {
        console.error("Error fetching comments:", error);
      } 
      finally {
        setCommentLoading(false);
      }
    };

   
    const handleChange=(e)=>{
       setCommentInput((prev)=>(
        {...prev,[e.target.name]:e.target.value}
       ))
    }

    const handleSubmit=async(e)=>{
      try{
        e.preventDefault();
        let response=await axios.post(`http://localhost:4000/api/comments/addComment`,commentInput,{
         withCredentials:true
        })
        setCommentInput({
           postId:postId,
          content:""
        })
        console.log(response);
        fetchComments(postId);
    }catch(err){
      console.log(err.message);
    }
     
    
    }
  useEffect(() => {

    fetchComments(postId);
    console.log(postId);
  }, [postId]); 
  
  

  // if (commentLoading) {
  //   return <p>Loading comments...</p>;
  // }

  return (
    <div className="comment-section">
      {/* Add Comment Input */}
      <div className="add-comment">
        <img
         src={currentUser.UserProfilePic ? `http://localhost:4000/uploads/${currentUser.UserProfilePic}` : "https://via.placeholder.com/800x400"}
          alt="Current User"
          className="user-pic"
        />
        <input
          type="text"
          placeholder="Write a comment..."
          value={commentInput.content}
          name="content"
          onChange={handleChange}
          className="comment-input"
        />
        <button className="send-button" onClick={handleSubmit}>
          Send
        </button>
      </div>

      {/* Display Comments */}
      <div className="comments-list">
    {comments.length === 0 ? (
        <p className="no_comment">No comments yet. Be the first to comment!</p>
    ) : (
        comments.map((comment) => (
            <div className="comment" key={comment.CommentID}>
                {/* <img
                    src={comment.UserProfilePic || "https://via.placeholder.com/50"}
                    alt={`${comment.UserName}'s profile`}
                    className="comment-user-pic"
                /> */}
                 <img
         src={comment.UserProfilePic ? `http://localhost:4000/uploads/${comment.UserProfilePic}` : "https://via.placeholder.com/800x400"}
          alt="Current User"
          className="comment-user-pic"
        />
                <div className="comment-content">
                    <h5 className="comment-user-name">{comment.UserName}</h5>
                    <p className="comment-text">{comment.Content}</p>
                </div>
            </div>
        ))
    )}
</div>

    </div>
  );
};

export default Comment;
