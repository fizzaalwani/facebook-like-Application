import express from 'express'
import { addLike,removeLike } from '../controllers/likes.js'

const router=express.Router()

router.post('/addLike/:postId',addLike)
router.post('/removeLike/:postId',removeLike)

export default router