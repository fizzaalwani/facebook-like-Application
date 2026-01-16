import sql from 'mssql';
import jwt from 'jsonwebtoken';
import { connectDB, closeDB } from '../routes/connect.js';

export const getUser=async(req,res)=>{

    try{
        const userId=req.params.userId;

        console.log(userId);
    
          const token = req.cookies.AccessToken;
              if (!token) return res.status(401).json({ message: "Authorization token is required" });
        
            //   const decoded = jwt.verify(token, process.env.JWT_KEY);
        
              await connectDB();
        
              const request = new sql.Request();
              request.input('UserID', sql.Int, userId);
        
              const result = await request.query('EXEC getUserProfileInfo @UserID');
              const userInfo = result.recordset;

              if (!userInfo || userInfo.length === 0) return res.status(404).json({ message: "No User found" });


              console.log(userInfo)
              return res.status(200).json(userInfo);

    } catch (error) {
        console.error("Error fetching posts:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });

    } finally {
        await closeDB();
    }

}
// export const updateUser = async (req, res) => {
//     try {
//         const userId = req.params.userId;
//         const { UserEmail, Gender, UserPhoneNo, UserBio, UserProfilePic, UserBGPic } = req.body;

//         // Log userId for debugging
//         console.log(userId);

//         // Check if the authorization token is provided
//         const token = req.cookies.AccessToken;
//         if (!token) return res.status(401).json({ message: "Authorization token is required" });

//         // Decode the token (optional step if you want to verify user)
//         // const decoded = jwt.verify(token, process.env.JWT_KEY);

//         await connectDB();

//         const request = new sql.Request();
//         request.input('UserID', sql.Int, userId);
        
//         // Handle nullable fields by setting them to null if not provided
//         request.input('UserEmail', sql.NVarChar, UserEmail || null);
//         request.input('Gender', sql.Char, Gender || null);
//         request.input('UserPhoneNo', sql.NVarChar, UserPhoneNo || null);
//         request.input('UserBio', sql.NVarChar, UserBio || null);
//         request.input('UserProfilePic', sql.NVarChar, UserProfilePic || null);
//         request.input('UserBGPic', sql.NVarChar, UserBGPic || null);

//         // Execute stored procedure for updating user data
//         const result = await request.query('EXEC UpdateUser @UserID, @UserEmail, @Gender, @UserPhoneNo, @UserBio, @UserProfilePic, @UserBGPic');

//         if (result.rowsAffected[0] === 0) {
//             return res.status(404).json({ message: "User not found or no changes made" });
//         }

//         return res.status(200).json({ message: "User updated successfully" });

//     } catch (error) {
//         console.error("Error updating user:", error);
//         return res.status(500).json({ message: "Internal server error", error: error.message });
//     } finally {
//         await closeDB();
//     }
// };

export const updateUser = async (req, res) => {
    try {
        const { UserEmail, Gender, UserPhoneNo, UserBio } = req.body; // Get text data from request body

        // Check if the authorization token is provided
        const token = req.cookies.AccessToken;
        if (!token) return res.status(401).json({ message: "Authorization token is required" });

        // Decode the token to verify user
        const decoded = jwt.verify(token, process.env.JWT_KEY);
        const { id: userId } = decoded;
        if (!userId) {
            return res.status(400).json({ message: "Invalid user ID" });
        }
        console.log("User ID:", userId);

        // Handle file uploads
        let profilePicPath = null;
        let bgPicPath = null;

        if (req.files) {
            if (req.files['UserProfilePic'] && req.files['UserProfilePic'][0]) {
                profilePicPath = req.files['UserProfilePic'][0].filename; // Save the file path
            }

            if (req.files['UserBGPic'] && req.files['UserBGPic'][0]) {
                bgPicPath = req.files['UserBGPic'][0].filename; // Save the file path
            }
        }

        // Connect to the database
        await connectDB();

        // Prepare SQL query parameters with defaults for nullable fields
        const request = new sql.Request();
        request.input('UserID', sql.Int, userId); // Input for userId
        request.input('UserEmail', sql.VarChar, UserEmail || 'email');
        request.input('Gender', sql.Char, Gender || null);
        request.input('UserPhoneNo', sql.VarChar, UserPhoneNo || null);
        request.input('UserBio', sql.VarChar, UserBio || null);
        request.input('UserProfilePic', sql.VarChar, profilePicPath); // Use the uploaded profile picture path
        request.input('UserBGPic', sql.VarChar, bgPicPath); // Use the uploaded background picture path

        // Execute the stored procedure to update user data
        const result = await request.query('EXEC UpdateUser @UserID, @UserEmail, @Gender, @UserPhoneNo, @UserBio, @UserProfilePic, @UserBGPic');

        if (result.rowsAffected[0] === 0) {
            return res.status(404).json({ message: "User not found or no changes made" });
        }

        // Return updated user data (from result)
        const updatedUser = result.recordset[0]; // This is the updated user data from the query result

        // Successfully updated user and returning updated data
        return res.status(200).json({ message: "User updated successfully", updatedUser });

    } catch (error) {
        // Log the error for debugging
        console.error("Error updating user:", error);

        // Return error response with proper error message
        return res.status(500).json({ message: "Internal server error", error: error.message });
    } finally {
        // Ensure database connection is closed after the operation
        await closeDB();
    }
};


export const getAllUsers = async (req, res) => {
    try {
        // Connect to the database
        await connectDB();

        const request = new sql.Request();

        // Execute the stored procedure
        const result = await request.query('EXEC GetAllUsersWithPostCountForAdmin');

        const users = result.recordset;

        // If no users are found, return an empty array
        if (!users || users.length === 0) {
            return res.status(404).json({ message: "No users found", data: [] });
        }

        // Return the user data
        return res.status(200).json(users);

    } catch (error) {
        console.error("Error fetching users:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
    } finally {
        await closeDB();
    }
};

export const deleteUser=async(req,res)=>{
    try {
        const userId=req.params.userId;
        // Connect to the database
        await connectDB();

        const request = new sql.Request();
        request.input('UserID',sql.Int,userId)
        // await request.query('EXEC DeletePost @UserID');

        // await request.query('EXEC DeleteStory @UserID');

        // await request.query('EXEC DeleteComment @UserID');
        // // Execute the stored procedure
        // const result = await request.query('EXEC DeleteUser @UserID');

    
        // if (result.rowsAffected[0] === 0) {
        //     return res.status(404).json({ message: "User not found or no changes made" });
        // }

        // return res.status(200).json({ message: "User deleted successfully" });
        const result = await request.query('EXEC DeleteUSER @UserID');

        // If no rows were affected, the user does not exist or was not deleted
        // if (result.rowsAffected[0] === 0) {
        //     return res.status(404).json({ message: "User not found or account not deleted" });
        // }

       
        return res.status(200).json({ message: "Account deleted successfully" });s

    } catch (error) {
        console.error("Error fetching users:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
    } finally {
        await closeDB();
    }
}

export const getAllFBUsers = async (req, res) => {
    try {

        const token = req.cookies.AccessToken;
        if (!token) return res.status(401).json({ message: "Authorization token is required" });
        
        
        await connectDB();

       
        const request = new sql.Request();

        
        const result = await request.query("EXEC getAllUserNames");

      
        if (result.recordset.length === 0) {
            return res.status(404).json({ message: "No users found" });
        }

       
        res.status(200).json({
            message: "Users retrieved successfully",
            users: result.recordset, // Array of user objects (userId, userName, userProfilePic)
        });
    } catch (err) {
        console.error("Error fetching users:", err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};
export const getFriends = async (req, res) => {
    try {
        const token = req.cookies.AccessToken;
        if (!token) return res.status(401).json({ message: "Authorization token is required" });

        const decoded = jwt.verify(token, process.env.JWT_KEY);
        const { id: userId } = decoded;
        if (!userId) {
            return res.status(400).json({ message: "Invalid user ID" });
        }

        await connectDB();  // Ensure the DB connection is successful

        const request = new sql.Request();
        request.input("CurrentUserID", sql.Int, userId);

        // Execute the query and log the result to check for any issues
        const result = await request.query("EXEC GetUserFriendsProfileInfo @CurrentUserID");

        console.log("Query Result: ", result.recordset);  // Log the result for debugging

        res.status(200).json({
            message: result.recordset.length > 0 ? "Friends retrieved successfully" : "No friends found",
            friends: result.recordset || [],
        });

    } catch (err) {
        console.error("Error fetching friends:", err);
        res.status(500).json({
            message: "Internal server error",
            error: err.message,
        });
    }
};


export const deleteAccount = async (req, res) => {
    try {
        const {userId}=req.params
        // Get the user ID from the JWT token
        const token = req.cookies.AccessToken;
        if (!token) return res.status(401).json({ message: "Authorization token is required" });

        // const decoded = jwt.verify(token, process.env.JWT_KEY);
        // const { id: userId } = decoded;
        // if (!userId) {
        //     return res.status(400).json({ message: "Invalid user ID" });
        // }

        console.log("User ID to delete account:", userId);

      
        await connectDB();

        // Prepare the SQL request
        const request = new sql.Request();
        request.input('UserID', sql.Int, userId);

   
        const result = await request.query('EXEC DeleteUSER @UserID');

        // If no rows were affected, the user does not exist or was not deleted
        // if (result.rowsAffected[0] === 0) {
        //     return res.status(404).json({ message: "User not found or account not deleted" });
        // }

       
        return res.status(200).json({ message: "Account deleted successfully" });

    } catch (error) {
        console.error("Error deleting account:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
    } finally {
        await closeDB();
    }
};
