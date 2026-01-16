import express from 'express'
import { getPosts,addPost, deletePost } from '../controllers/posts.js';
import { upload } from '../middlewares/multer.js';

const router=express.Router()

router.get('/:paramUserId?',getPosts);
router.post('/addPost', upload.single('file'), addPost);
router.delete('/delete/:postId', deletePost);

export default router