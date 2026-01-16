import bcrypt from 'bcrypt';
import sql from 'mssql';
import jwt from 'jsonwebtoken'
import { connectDB, closeDB } from '../routes/connect.js';

export const createAdmin = async (req, res) => {
    try {
        const {adminName, adminPassword } = req.body;

        // Ensure input data is valid
        if (!adminName || !adminPassword) {
            return res.status(400).json({ message: "UserID, AdminName, and AdminPassword are required" });
        }

        // Hash the admin password using bcrypt
        const salt = await bcrypt.genSalt(10); // Generate a salt
        const hashedPassword = await bcrypt.hash(adminPassword, salt); // Hash the password

       
        await connectDB();

 
        const request = new sql.Request();
        request.input('AdminName', sql.VarChar, adminName);
        request.input('AdminPassword', sql.VarChar, hashedPassword);

        
        await request.query('exec CreateAdmin @AdminName ,@AdminPassword');

       
        return res.status(200).json({ message: 'Admin created successfully' });

    } catch (error) {
        console.error("Error creating admin:", error);
        return res.status(500).json({ message: "Internal server error", error: error.message });
    } finally {
        await closeDB();
    }
};
export const login = async (req, res) => {
    try {
        const  { UserName, UserPassword } = req.body;

        // Ensure database connection is open
        await connectDB();

        const request = new sql.Request();
        request.input('AdminName', sql.VarChar, UserName);
        request.input('AdminPassword', sql.VarChar, UserPassword);

        // Correct SQL query with parameterized execution
        const result = await request.query('EXEC LoginAdmin @AdminName, @AdminPassword');


        if (!result) {
            return res.status(400).json({ message: 'Admin does not exist' });
        }
        // if (result.recordset.length === 0) {
        //     return res.status(400).json({ message: 'Admin does not exist' });
        // }

        const hashedPassword = result.recordset[0].StoredPassword;
        const adminID = result.recordset[0].AdminID;
        const role = result.recordset[0].Type;

        // Compare the plain password with the hashed password
        const isMatch = await bcrypt.compare(UserPassword, hashedPassword);

        if (!isMatch) {
            return res.status(400).json({ message: "Incorrect password" });
        }

    
        const token = jwt.sign({ id: adminID, role: role }, process.env.JWT_KEY);

        
        res.cookie("AccessToken", token, {
            httpOnly: true,
            sameSite: "None",
            secure: true
        }).status(200).json({ adminInfo: result.recordset[0], role: role });  // Return admin info

    } catch (err) {
        console.log("Error:", err);
        return res.status(500).json({ message: "Internal server error", error: err });
    }
};

export const logout = (req, res) => {
    res.clearCookie("AccessToken", {
        secure: true,
        sameSite: "None"
    }).status(200).json({ message: "User has been logged out" });
};
