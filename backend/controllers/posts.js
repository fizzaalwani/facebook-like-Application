import sql from 'mssql';
import jwt from 'jsonwebtoken';
import { connectDB, closeDB } from '../routes/connect.js';

// export const getPosts = async (req, res) => {
//   try {
//       const token = req.cookies.AccessToken;
//       if (!token) return res.status(401).json({ message: "Authorization token is required" });

//       const decoded = jwt.verify(token, process.env.JWT_KEY);
//       const { id: userId } = decoded;
//       if (!userId) return res.status(400).json({ message: "Invalid user ID" });

//       await connectDB();

//       const request = new sql.Request();
//       request.input('UserID', sql.Int, userId);

//       const result = await request.query('EXEC GetUserAndFriendsPosts @UserID');
//       const posts = result.recordset;

//       if (!posts || posts.length === 0) return res.status(404).json({ message: "No posts found" });

//       return res.status(200).json(posts);
//   } catch (error) {
//       console.error("Error fetching posts:", error);
//       return res.status(500).json({ message: "Internal server error", error: error.message });
//   } finally {
//       await closeDB();
//   }
// };


export const getPosts = async (req, res) => {
  try {
    const token = req.cookies.AccessToken;
    if (!token) {
      return res.status(401).json({ message: "Authorization token is required" });
    }

    const decoded = jwt.verify(token, process.env.JWT_KEY);
    const { id: userId } = decoded;
    if (!userId) {
      return res.status(400).json({ message: "Invalid user ID" });
    }

    const paramUserId = req.params.paramUserId; // Extract user ID from the URL parameter (/:paramUserId)

    await connectDB();

    const request = new sql.Request();
    request.input('CurrentUserID', sql.Int, userId);

    if (paramUserId) {
      // If a specific user ID is provided in the URL, fetch only that user's posts
      request.input('UserID', sql.Int, paramUserId);
      const result = await request.query('select * from  GetUserDetails(@UserID)');
      const posts = result.recordset || [];

      return res.status(200).json({
        message: posts.length > 0 ? "Posts retrieved successfully" : "No posts found",
        posts,
      });

      return res.status(200).json(posts);
    } else {
      const result = await request.query("EXEC GetUserAndFriendsPosts @CurrentUserID");
      const posts = result.recordset || [];

      return res.status(200).json({
        message: posts.length > 0 ? "Posts retrieved successfully" : "No posts found",
        posts,
      });
    }
  } catch (error) {
    console.error("Error fetching posts:", error);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  } finally {
    await closeDB();
  }
};



export const addPost = async (req, res) => {
    try {
      const { content } = req.body; // Extract content from the request body
      const file = req.file; // Extract the uploaded file
  
      // Extract token from cookies
      const token = req.cookies.AccessToken;
      if (!token) {
        return res.status(401).json({ message: "Authorization token is required" });
      }
  
      // Verify and decode the token
      const decoded = jwt.verify(token, process.env.JWT_KEY);
      const { id: userId } = decoded;
  
      // Get the file path or set it to null if no file
      // const postImg = file ? `uploads/${file.filename}` : null;
      const postImg = file ? file.filename : null;
  
      // Ensure database connection is open
      await connectDB();
  
      // Create a new SQL request
      const request = new sql.Request();
      request.input('UserID', sql.Int, userId);
      request.input('PostImg', sql.VarChar, postImg);
      request.input('Content', sql.VarChar, content);
  
      // Execute stored procedure
      await request.query('EXEC CreatePost @UserID, @PostImg, @Content');
  
      return res.status(201).json({ message: "Post created successfully"});
    } catch (error) {
      console.error("Error creating post:", error);
      return res.status(500).json({ message: "Internal server error", error: error.message });
    } finally {
      await closeDB(); // Ensure database connection is closed
    }
  };



export const deletePost = async (req, res) => {
  try {
    const { postId } = req.params; 

    console.log('Post ID:', postId); 

  
    const token = req.cookies.AccessToken;
    if (!token) {
      return res.status(401).json({ message: "Authorization token is required" });
    }

    // const decoded = jwt.verify(token, process.env.JWT_KEY);
    // const { id: userId } = decoded;

    
    await connectDB();

  
    const request = new sql.Request();
    request.input('PostID', sql.Int, postId);

 
    const result = await request.query('EXEC DeletePost  @PostID');

    // if (result.rowsAffected[0] == 0) {
    //   return res.status(404).json({ message: "Post not found or unauthorized action" });
    // }

    return res.status(200).json({ message: "Post deleted successfully" });
  } catch (error) {
    console.error("Error deleting post:", error);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  } finally {
    await closeDB(); // Ensure database connection is closed
  }
};