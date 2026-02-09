import express from 'express';
import { getStatus, getHealth } from '../../controllers/userController/homeController.js';

const router = express.Router();

router.get('/', getStatus);
router.get('/health', getHealth);

export default router;
