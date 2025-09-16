import express from 'express';
import { register, login } from '../controllers/authController.js';
import protect from '../middleware/protect.js';

const router = express.Router();

router.post('/register', register);
router.post('/login', login);


// ✅ Protected route
router.get('/profile', protect, (req, res) => {
  res.json({ message: `Welcome user ${req.user.email}` });
});

export default router;
