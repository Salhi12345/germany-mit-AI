import express from 'express';
import { chatController } from '../controllers/chatController.js';
import { validateChatRequest } from '../middleware/validation.js';

const router = express.Router();

router.post('/', validateChatRequest, chatController);

export default router;