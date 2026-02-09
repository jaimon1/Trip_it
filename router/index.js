import express from 'express';
import userRoutes from './user/userRoutes.js';
import adminRoutes from './admin/adminRoutes.js';

const router = express.Router();

router.use('/', userRoutes);
router.use('/admin', adminRoutes);

export default router;
