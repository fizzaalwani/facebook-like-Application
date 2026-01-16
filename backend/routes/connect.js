import sql from 'mssql'


export const db={
    server: 'localhost',           // Your SQL Server hostname
    database: 'Facebook_Like_Application',           // Your database name
    user: 'fizza',                 // Your SQL Server username
    password: 'banafsha',          // Your SQL Server password
    options: {
        encrypt: true,             // Use SSL encryption
        trustServerCertificate: true  // This will trust the server certificate
    }
}

export const connectDB=async()=>{
    try {
        await sql.connect(db);
        console.log("Connected to SQL Server");
    } catch (err) {
        console.log("Error connecting to database:", err);
        throw err;  
    }
}

export const closeDB=async()=>{
    try {
        await sql.close();
        console.log("Connection to SQL Server closed");
    } catch (err) {
        console.log("Error closing database connection:", err);
    }
}
