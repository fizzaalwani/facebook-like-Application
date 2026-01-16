import express from 'express'
import userRoutes from './routes/users.js'
import postRoutes from './routes/posts.js'
import commentRoutes from './routes/comments.js'
import likeRoutes from './routes/likes.js'
import authRoutes from './routes/auth.js'
import adminRoutes from './routes/admin.js'
import storyRoutes from './routes/story.js'
import relationshipRoutes from './routes/relationship.js'
import path from 'path'
import {db} from './routes/connect.js'
import cookieParser from 'cookie-parser'
import cors from 'cors'
import 'dotenv/config'

const app=express();

// const __dirname = path.dirname(new URL(import.meta.url).pathname);
// const uploadsPath = path.join(__dirname, 'uploads'); // The correct path to the 'uploads' folder


const __dirname = path.dirname(decodeURI(new URL(import.meta.url).pathname)).replace(/^\/([A-Za-z]:)/, '$1'); // Fix for Windows
const uploadsPath = path.join(__dirname, 'uploads');
// Serve static files from 'uploads' directory
app.use('/uploads', express.static(uploadsPath));
console.log(path.join(__dirname, 'uploads'));

app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use(cors({
    origin: 'http://localhost:5173', // Replace with your frontend URL
    credentials: true,
  }));
app.use(cookieParser())







app.use('/api/users',userRoutes)
app.use('/api/posts',postRoutes)
app.use('/api/likes',likeRoutes)
app.use('/api/admin',adminRoutes)
app.use('/api/story',storyRoutes)
app.use('/api/comments',commentRoutes)
app.use('/api/auth',authRoutes)
app.use('/api/relationships',relationshipRoutes)



app.listen(process.env.PORT,()=>{
    console.log("server is running on ",process.env.PORT)
})
console.log("hello");