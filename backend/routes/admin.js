import express from 'express'
import { deleteUser, getAllUsers } from '../controllers/users.js'
import { createAdmin, login, logout } from '../controllers/admin.js';

const router=express.Router()

router.get('/getAllUsers',getAllUsers);
router.post('/register',createAdmin);
router.post('/login',login);
router.post('/logout',logout)
router.delete('/delete/:userId',deleteUser);
export default router