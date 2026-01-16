import bcrypt from 'bcrypt';
import sql from 'mssql';
import jwt from 'jsonwebtoken'
import { connectDB, closeDB } from '../routes/connect.js';

export const register = async (req, res) => {
    try {
        // Get data from the request body
        const { userName, userEmail, userPhoneNo, userPassword, userDOB, gender} = req.body;

        // Ensure database connection is open
        await connectDB();

        // Check if the user already exists using the stored procedure
        const request = new sql.Request();
        request.input('UserName', sql.VarChar, userName);
        request.input('UserEmail', sql.VarChar, userEmail);

        const checkResult = await request.query('EXEC CheckUserExists @UserName, @UserEmail');

        console.log("Check Result:", checkResult.recordset); // Log to see the result

        // If user already exists, return a message
        if (checkResult.recordset[0].userExists > 0) {
            return res.status(400).json({ message: 'User Already Exists' });
        }

        // Hashing the password using bcrypt and async/await for clarity
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(userPassword, salt);

        // If the user does not exist, insert the user into the database
        const insertUserQuery = `
            EXEC AddUser @UserName, @UserEmail, @UserPhoneNo, @UserPassword, @UserDOB, @Gender
        `;

        const insertRequest = new sql.Request();
        insertRequest.input('UserName', sql.VarChar, userName);
        insertRequest.input('UserEmail', sql.VarChar, userEmail);
        insertRequest.input('UserPhoneNo', sql.Char(11), userPhoneNo);
        insertRequest.input('UserPassword', sql.VarChar, hashedPassword); // Store the hashed password
        insertRequest.input('UserDOB', sql.Date, userDOB);
        insertRequest.input('Gender', sql.Char(1), gender);

        await insertRequest.query(insertUserQuery);

        return res.status(201).json({ message: 'User registered successfully' });
    } catch (err) {
        console.log("Error:", err);
        return res.status(500).json({ message: "Internal server error", error: err });
    } finally {
        // Ensure the connection is closed after the operation
        await closeDB();
    }
};

export const login = async (req, res) => {
    try {
      const { UserName, UserPassword } = req.body;
  
      // Ensure database connection is open
      await connectDB();
  
      const request = new sql.Request();
      request.input('UserName', sql.VarChar, UserName);
  
      const checkResult = await request.query(`EXEC CheckForLogin @userName`);
      console.log(checkResult.recordset);
  
      if (!checkResult.recordset || checkResult.recordset.length === 0) {
        return res.status(400).json({ message: 'Wrong Username or password' });
      }
  
      const hashedPassword = checkResult.recordset[0].UserPassword;
  
      // Ensure UserPassword and hashedPassword are valid
      if (!UserPassword || !hashedPassword) {
        return res.status(400).json({ message: 'Invalid credentials provided' });
      }
  
      // Compare the plain password with the hashed password
      const isMatch = await bcrypt.compare(UserPassword, hashedPassword);
  
      if (!isMatch) {
        return res.status(400).json({ message: "Incorrect password or username" });
      }
  
console.log(checkResult.recordset[0].UserID);
      const token=jwt.sign({id:checkResult.recordset[0].UserID},process.env.JWT_KEY)

      res.cookie("AccessToken",token,{
        httpOnly:true,
        sameSite:"None",
        secure:true
      }).status(200).json(checkResult.recordset[0]);
    //   return res.status(200).json({ message: "User LoggedIn successfully" });
  
    } catch (err) {
      console.log("Error:", err);
      return res.status(500).json({ message: "Internal server error", error: err });
    }
  };


  export const logout=(req,res)=>{
    res.clearCookie("AccessToken",{
        secure:true,
        sameSite:"none"
    }).status(200).json({message:"User have been logged out"});
  }
  