import { Router } from 'express';
import { getDesigns, createDesign, updateDesign, deleteDesign, getStats } from '../controllers/designController';
import { authenticateToken } from '../middleware/authMiddleware';
import { upload } from '../config/multer';

const router = Router();

// Public
router.get('/', getDesigns);

// Protected (Admin)
router.post('/', authenticateToken, upload.fields([{ name: 'thumbnail', maxCount: 1 }, { name: 'images', maxCount: 5 }]), createDesign);
router.put('/:id', authenticateToken, upload.fields([{ name: 'thumbnail', maxCount: 1 }]), updateDesign);
router.delete('/:id', authenticateToken, deleteDesign);
router.get('/stats', authenticateToken, getStats);

export default router;
