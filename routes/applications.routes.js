import express from 'express'
import upload from '../middlewares/multerMiddlewares.js';
import { approveApplications, getApplications, submitApplication } from '../controllers/applications.controllers.js';
import { verifyAdmin, verifyToken } from '../middlewares/authMiddlewares.js';

const router = express.Router();

router.post('/', verifyToken,  upload.single('profilePhoto'), submitApplication)
router.get('/', verifyToken, verifyAdmin, getApplications)
router.post('/approve/:id', verifyToken, verifyAdmin, approveApplications);

export default router;