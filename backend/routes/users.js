import express from 'express'
import {  getUser, updateUser,getAllFBUsers,getFriends, deleteAccount } from '../controllers/users.js'
import { upload } from '../middlewares/multer.js'

const router=express.Router()

router.get('/getAllUsers',getAllFBUsers)
router.get('/getFriends',getFriends)
router.get('/find/:userId',getUser)
router.post('/deleteAccount/:userId',deleteAccount)
router.put('/update',upload.fields([{ name: 'UserProfilePic' }, { name: 'UserBGPic' }]),updateUser)



export default router