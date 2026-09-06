import express from 'express';
import { submitVerification } from '../controllers/verificationController.js';

const router = express.Router();

// Submit a new verification 
router.post('/', submitVerification);

export default router;
