import express from 'express';
import upload from '../middleware/upload.js';
import {
    createItem,
    getItems,
    updateItem,
    deleteItem
} from '../controllers/itemController.js';

const router = express.Router();

router.post('/', upload.single('image'), createItem);
router.get('/', getItems);
router.put('/:id', upload.single('image'), updateItem);
router.delete('/:id', deleteItem);

export default router;
