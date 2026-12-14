import express from 'express';
import { getProperties, getPropertyById, createProperty, updateProperty, deleteProperty, searchProperties, getMyProperties } from '../controllers/propertyController.js';
import upload from '../middleware/upload.js';
import requireAuth from '../middleware/requireAuth.js';

const router = express.Router();
router.get('/', getProperties);
router.get('/search', searchProperties);
router.get('/mine', requireAuth, getMyProperties);
router.get('/:id', getPropertyById);
router.post('/', requireAuth, upload.array('images', 10), createProperty);
router.put('/:id', requireAuth, upload.array('images', 10), updateProperty);
router.delete('/:id', requireAuth, deleteProperty);
export default router;
