import express from 'express';
import { handleSignup } from '../controllers/signupController.js';

const router = express.Router();

router.post('/', handleSignup);

export default router;
