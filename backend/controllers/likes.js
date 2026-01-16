// import { connectDB, closeDB } from '../routes/connect.js';
// import jwt from 'jsonwebtoken'
// import sql from 'mssql'

// export const addLike = async (req, res) => {
//     try {
//         const postId = parseInt(req.params.postId);
//         const token = req.cookies.AccessToken;

//         if (isNaN(postId)) {
//             return res.status(400).json({ message: "Invalid Post ID" });
//         }

//         if (!token) {
//             return res.status(401).json({ message: "Authorization Token is required" });
//         }

//         const decoded = jwt.verify(token, process.env.JWT_KEY);
//         const { id: userId } = decoded;

//         if (!userId) {
//             return res.status(400).json({ message: "Invalid user ID" });
//         }

//         await connectDB();

//         const request = new sql.Request();

//         // Check if the post exists
//         request.input('UserID', sql.Int, userId);
//         request.input('PostID', sql.Int, postId);

//         const result = await request.query('EXEC doesPostExists @PostID');

//         if (result.recordset[0].post === 0) {
//             return res.status(404).json({ message: "Post not found" });
//         }

//         const getLikesRequest = new sql.Request();
//         getLikesRequest.input('UserID', sql.Int, userId);
//         getLikesRequest.input('PostID', sql.Int, postId);
//         const addLikeresult = await getLikesRequest.query('EXEC AddLike @UserID,@PostID');


//         if (addLikeresult .rowsAffected[0] === 0) {
//             return res.status(400).json({ message: "Failed to add Like" });
//           }
      
//           return res.status(201).json({ message: "Post Liked successfully" });

//     } catch (err) {
//         console.error("Error Adding Like:", err);
//         return res.status(500).json({ message: "Internal server error", err: err.message });
//     } finally {
//         await closeDB();
//         console.log("SQL connection closed");
//     }
// };


// export const removeLike = async (req, res) => {
//     try {
//         const likeId = parseInt(req.params.likeId);
//         const token = req.cookies.AccessToken;

    

//         if (!token) {
//             return res.status(401).json({ message: "Authorization Token is required" });
//         }

//         const decoded = jwt.verify(token, process.env.JWT_KEY);
//         const { id: userId } = decoded;

//         if (!userId) {
//             return res.status(400).json({ message: "Invalid user ID" });
//         }

//         await connectDB();

     

//         const request = new sql.Request();
//         request.input('LikeID', sql.Int, likeId);
//         const result = await request.query('EXEC RemoveLike @LikeID');


//         if (result .rowsAffected[0] === 0) {
//             return res.status(400).json({ message: "Failed to remove Like" });
//           }
      
//           return res.status(201).json({ message: "Like removed successfully" });

//     } catch (err) {
//         console.error("Error Removing Like:", err);
//         return res.status(500).json({ message: "Internal server error", err: err.message });
//     } finally {
//         await closeDB();
//         console.log("SQL connection closed");
//     }
// };


import { connectDB, closeDB } from '../routes/connect.js';
import jwt from 'jsonwebtoken';
import sql from 'mssql';

// Add a Like
export const addLike = async (req, res) => {
    try {
        const postId = parseInt(req.params.postId);
        const token = req.cookies.AccessToken;

        if (isNaN(postId)) {
            return res.status(400).json({ message: "Invalid Post ID" });
        }

        if (!token) {
            return res.status(401).json({ message: "Authorization Token is required" });
        }

        const decoded = jwt.verify(token, process.env.JWT_KEY);
        const { id: userId } = decoded;

        if (!userId) {
            return res.status(400).json({ message: "Authorization Token required" });
        }

        await connectDB();

        const checkPostRequest = new sql.Request();
        checkPostRequest.input('PostID', sql.Int, postId);

        // Check if post exists
        const postExistsResult = await checkPostRequest.query('EXEC doesPostExists @PostID');
        if (postExistsResult.recordset[0]?.post === 0) {
            return res.status(404).json({ message: "Post not found" });
        }

        // Check if like already exists
        const checkLikeRequest = new sql.Request();
        checkLikeRequest.input('UserID', sql.Int, userId);
        checkLikeRequest.input('PostID', sql.Int, postId);
        const likeExistsResult = await checkLikeRequest.query('EXEC CheckLikeExists @UserID,@PostID');;
        if (likeExistsResult.recordset[0]?.LikeCount > 0) {
            return res.status(409).json({ message: "Like already exists" });
        }

        // Add like
        const addLikeRequest = new sql.Request();
        addLikeRequest.input('UserID', sql.Int, userId);
        addLikeRequest.input('PostID', sql.Int, postId);
        const addLikeResult = await addLikeRequest.query('EXEC AddLike @UserID, @PostID');

        if (addLikeResult.rowsAffected[0] === 0) {
            return res.status(400).json({ message: "Failed to add Like" });
        }

        return res.status(201).json({ message: "Post Liked successfully" });
    } catch (err) {
        console.error("Error Adding Like:", err);
        return res.status(500).json({ message: "Internal server error", error: err.message });
    } finally {
        await closeDB();
    }
};

// Remove a Like
export const removeLike = async (req, res) => {
    try {
        const postId = parseInt(req.params.postId);
        const token = req.cookies.AccessToken;

        if (isNaN(postId)) {
            return res.status(400).json({ message: "Invalid post ID" });
        }

        if (!token) {
            return res.status(401).json({ message: "Authorization Token is required" });
        }

        const decoded = jwt.verify(token, process.env.JWT_KEY);
        const { id: userId } = decoded;

        if (!userId) {
            return res.status(400).json({ message: "Invalid user ID" });
        }

        await connectDB();

        // Check if like exists and belongs to the user
        const checkLikeRequest = new sql.Request();
        checkLikeRequest.input('UserID', sql.Int, userId);
        checkLikeRequest.input('PostID', sql.Int, postId);

        const likeExistsResult = await checkLikeRequest.query('EXEC CheckLikeExists @UserID,@PostID');
        if (likeExistsResult.recordset[0]?.LikeCount === 0) {
            return res.status(404).json({ message: "Like not found or does not belong to the user" });
        }

        // Remove like
        const removeLikeRequest = new sql.Request();
        removeLikeRequest.input('UserID', sql.Int, userId);
        removeLikeRequest.input('PostID', sql.Int, postId);
        const removeLikeResult = await removeLikeRequest.query('EXEC RemoveLike @UserID,@PostID');

        if (removeLikeResult.rowsAffected[0] === 0) {
            return res.status(400).json({ message: "Failed to remove Like" });
        }

        return res.status(200).json({ message: "Like removed successfully" });
    } catch (err) {
        console.error("Error Removing Like:", err);
        return res.status(500).json({ message: "Internal server error", error: err.message });
    } finally {
        await closeDB();
    }
};

