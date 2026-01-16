import express from 'express'
import { CheckRelationship, UnFollowUser,followUser } from '../controllers/relationship.js'


const router=express.Router()

router.get('/findFollower/:OtherUserId',CheckRelationship)
router.post('/unfollowUser/:OtherUserId',UnFollowUser)
router.post('/followUser/:OtherUserId',followUser)

export default router