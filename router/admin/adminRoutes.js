import express from 'express';
import { getLogin, postLogin, getDashboard, logout } from '../../controllers/adminController/adminController.js';
import { adminAuth } from '../../auth/adminAuth.js';

const router = express.Router();

router.get('/login', getLogin);
router.post('/login', postLogin);
router.get('/logout', logout);

router.get('/dashboard', adminAuth, getDashboard);

export default router;
