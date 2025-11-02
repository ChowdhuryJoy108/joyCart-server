
import express from 'express'
import {verifyToken } from '../middlewares/authMiddlewares.js'
import { checkAdmin, checkSeller } from '../controllers/users.controllers.js'


const router = express.Router()

router.get('/admin', verifyToken, checkAdmin)
router.get('/seller', verifyToken, checkSeller)
export default router