import express from 'express';
import { message } from '../controllers/chatBotMessage.js';

const router = express.Router();

router.post("/message", message)


export default router;