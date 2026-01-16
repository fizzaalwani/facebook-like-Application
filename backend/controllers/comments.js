import { connectDB, closeDB } from '../routes/connect.js';
import jwt from 'jsonwebtoken'
import sql from 'mssql'

export const getComments=async(req,res)=>{
    
    try{

    //  let postId=req.params.postId;
        const token=req.cookies.AccessToken;

       let postId = parseInt(req.params.postId);
        console.log(postId)
        if (isNaN(postId)) {
            return res.status(400).json({ message: "Invalid Post ID" });
        }
        console.log("Post ID is:",postId);
        if(!token){
            return res.status(401).json({messgae:"Authorization Token is required"})
        }

        const  decoded=jwt.verify(token,process.env.JWT_KEY);

        const { id: userId } = decoded;


        if (!userId) {
            return res.status(400).json({ message: "Invalid user ID" });
        }
      
        await connectDB();

        const request=new sql.Request();

        request.input('PostID', sql.Int, postId);
    const result = await request.query('EXEC doesPostExists @PostID');

    if (result.recordset[0].post === 0) {
      return res.status(404).json({ message: "Post not found" });
    }

    console.log("Decoded User ID:", userId);
    console.log("PostID from request:", postId);

    const commentResult = await request.query("EXEC GetCommentsForPost @PostID");
    const comments = commentResult.recordset || [];
    console.log(comments);
    
    // If no comments are found, return an empty array or null (based on your requirement)
    return res.status(200).json({ comments: comments.length === 0 ? [] : comments });
    
    }catch(err){

        console.error("Error fetching posts:", err);
        return res.status(500).json({ message: "Internal server error", err: err.message });

    }finally{

        await closeDB();
        console.log("sql connection closed")
    }
}
export const addComment = async (req, res) => {
    try {
     let { postId, content } = req.body;
  
      // Retrieve the token from cookies
      const token = req.cookies.AccessToken;
      if (!token) {
        return res.status(401).json({ message: "Authorization Token is required" });
      }
  
    
      const decoded = jwt.verify(token, process.env.JWT_KEY);
      const userId = decoded.id; 
  
      if (!userId) {
        return res.status(400).json({ message: "Invalid user ID" });
      }
  
     
      if (!postId || !content) {
        return res.status(400).json({ message: "Post ID and Content are required" });
      }
  
      await connectDB();
  
      const request = new sql.Request();
      request.input("UserID", sql.Int, userId);
      request.input("PostID", sql.Int, postId);
      request.input("Content", sql.VarChar, content);

     
      const result = await request.query('EXEC doesPostExists @PostID');
  
      if (result.recordset[0].post === 0) {
        return res.status(404).json({ message: "Post not found" });
      }
  
      const insertResult = await request.query("EXEC AddComment @UserID,@PostID,@Content")
     
  
    
      if (insertResult.rowsAffected[0] === 0) {
        return res.status(400).json({ message: "Failed to add comment" });
      }
  
      return res.status(201).json({ message: "Comment added successfully" });
    } catch (err) {
      console.error("Error adding comment:", err);
      return res.status(500).json({ message: "Internal server error", error: err.message });
    } finally {
      await closeDB();
      console.log("SQL connection closed");
    }
  };
  