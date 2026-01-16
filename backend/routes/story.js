import express from 'express'
import { upload } from '../middlewares/multer.js';
import getStories, { createStory } from '../controllers/story.js'

const router=express.Router()

router.post('/createStory',upload.single('file'),createStory)
router.get('/getStoriesOfU&F',getStories)

export default router