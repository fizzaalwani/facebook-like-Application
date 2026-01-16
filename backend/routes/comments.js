import express from 'express'
import { addComment, getComments } from '../controllers/comments.js';

const router=express.Router()

router.get('/:postId',getComments);
router.post('/addComment',addComment)
export default router