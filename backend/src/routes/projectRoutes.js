import express from 'express';
import { getLocalProjects, getProjectById } from '../controllers/projectController.js';

const router = express.Router();

// Get projects based on location
router.get('/', getLocalProjects);

// Get specific project details
router.get('/:id', getProjectById);

export default router;
