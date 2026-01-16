import sql from 'mssql';
import jwt from 'jsonwebtoken';
import cron from 'node-cron';
import { connectDB, closeDB } from '../routes/connect.js';

export const createStory=async(req,res)=>{
    try{
        const token = req.cookies.AccessToken;
        if (!token) {
          return res.status(401).json({ message: "Authorization token is required" });
        }
    
        const decoded = jwt.verify(token, process.env.JWT_KEY);
        const { id: userId } = decoded;
        if (!userId) {
          return res.status(400).json({ message: "Invalid user ID" });
        }

        
        const file = req.file; 

        if (!file) {
          return res.status(400).json({ message: 'image is required' });
        }

        const image = file.filename;

        await connectDB();
    
    const request = new sql.Request();
    request.input('UserId', sql.Int, userId);
    request.input('Image', sql.VarChar, image);

    // Execute the CreateStory stored procedure
    const result = await request.query('EXEC CreateStory @UserId, @Image');

    return res.status(201).json(result.recordset);
    }catch (error) {
        console.error("Error creating story:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
      } finally {
        await closeDB();
      }
     
}



const getStories = async (req,res) => {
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

    await connectDB();

    const request = new sql.Request();
    request.input('CurrentUserId', sql.Int, userId);

    const result = await request.query('EXEC GetUserAndFriendsStories @CurrentUserId');

    return res.status(201).json(result.recordset); // Contains the user's and their friends' stories
  } catch (error) {
    console.error("Error creating story:", error);
    return res.status(500).json({ message: "Internal server error", error: error.message });
  } finally {

    await closeDB();
  }
};

export default getStories;


const deleteExpiredStories = async (req,res) => {
    try {
      await connectDB();
  
      const request = new sql.Request();
      
      // Execute the DeleteExpiredStories stored procedure
      const result = await request.query('EXEC DeleteExpiredStories');
  
      console.log('Expired stories deleted successfully:', result.recordset);
    }catch (error) {
        console.error("Error deleting story:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
      } finally {
        await closeDB();
      }
  };
  
  // Set up a cron job to run every hour (or you can trigger this manually)
  cron.schedule('0 * * * *', deleteExpiredStories);