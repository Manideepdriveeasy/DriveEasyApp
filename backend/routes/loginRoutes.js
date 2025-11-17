import express from 'express';
import { handleLogin } from '../controllers/loginController.js';

const router = express.Router();

// Login route
router.post('/', handleLogin);

export default router;