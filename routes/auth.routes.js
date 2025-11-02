import express from 'express'
import { loginUser, logoutUser, registerUser } from '../controllers/auth.controllers.js';
import { verifyToken } from '../middlewares/authMiddlewares.js';
import upload from '../middlewares/multerMiddlewares.js';
const router = express.Router();

router.post('/signup', upload.single('profilePhoto'),  registerUser);
router.post('/signin', loginUser);
router.post('/signout', logoutUser)

router.get("/me", verifyToken, (req, res) => {
  res.status(200).json(req.user);
});

export default router;