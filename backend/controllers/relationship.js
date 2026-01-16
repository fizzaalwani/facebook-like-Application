import sql from 'mssql';
import jwt from 'jsonwebtoken';
import { connectDB, closeDB } from '../routes/connect.js';

export const CheckRelationship=async(req,res)=>{
 try{
   const OtherUserId=req.params.OtherUserId;
   const token = req.cookies.AccessToken;
        if (!token) return res.status(401).json({ message: "Authorization token is required" });
  
        const decoded = jwt.verify(token, process.env.JWT_KEY);
        const { id: userId } = decoded;
        if (!userId) return res.status(400).json({ message: "Invalid user ID" });
  
        await connectDB();
  
        const request = new sql.Request();
        request.input('currentuserID', sql.Int, userId);
        request.input('OtherUserID', sql.Int, OtherUserId);
  
        const result = await request.query('EXEC CheckFollower @currentuserID,@OtherUserID');
        const follower = result.recordset;
  
  
        return res.status(200).json(follower);

 }catch (error) {
        console.error("Error fetching posts:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });

    } finally {
        await closeDB();
    }
}


export const UnFollowUser = async (req, res) => {
    try {
        const OtherUserId = req.params.OtherUserId;
        const token = req.cookies.AccessToken;
        if (!token) return res.status(401).json({ message: "Authorization token is required" });

        const decoded = jwt.verify(token, process.env.JWT_KEY);
        const { id: userId } = decoded;
        if (!userId) return res.status(400).json({ message: "Invalid user ID" });

        await connectDB();

        const request = new sql.Request();
        request.input('currentuserID', sql.Int, userId);
        request.input('OtherUserID', sql.Int, OtherUserId);

        // Execute the SQL procedure
        const result = await request.query('EXEC unfollow @currentuserID, @OtherUserID');

        // Check if rows were affected
        if (result && result.recordset && result.recordset[0].RowsAffected > 0) {
            return res.status(200).json({ message: "Successfully unfollowed the user" });
        } else {
            return res.status(400).json({ message: "Unfollow operation failed. No rows affected." });
        }
    } catch (error) {
        console.error("Error fetching posts:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
    } finally {
        await closeDB();
    }
};

   
export const followUser=async(req,res)=>{
    try{
      const OtherUserId=req.params.OtherUserId;
      const token = req.cookies.AccessToken;
           if (!token) return res.status(401).json({ message: "Authorization token is required" });
     
           const decoded = jwt.verify(token, process.env.JWT_KEY);
           const { id: userId } = decoded;
           if (!userId) return res.status(400).json({ message: "Invalid user ID" });
     
           await connectDB();
     
           const request = new sql.Request();
           request.input('currentuserID', sql.Int, userId);
           request.input('OtherUserID', sql.Int, OtherUserId);
     
           const result = await request.query('EXEC follow @currentuserID, @OtherUserID');
           return res.status(200).json({ message: "Successfully followed the user" });
           

   
    }catch (error) {
           console.error("Error fetching posts:", error);
           return res.status(500).json({ message: "Internal server error", error: error.message });
         
       } finally {
           await closeDB();
       }
   }