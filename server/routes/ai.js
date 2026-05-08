const express = require('express');
const axios = require('axios');
const multer = require('multer');
const FormData = require('form-data');
const router = express.Router();

const AI_SERVICE_URL = process.env.AI_SERVICE_URL || 'http://localhost:8000';
const upload = multer({ storage: multer.memoryStorage(), limits: { fileSize: 25 * 1024 * 1024 } });

// POST /api/ai/chat — RAG-enhanced chat
router.post('/chat', async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/api/chat`, req.body, { timeout: 30000 });
    res.json(response.data);
  } catch (err) {
    res.json({ response: 'I apologize, the AI assistant is currently offline. Please try again later or contact us directly.' });
  }
});

// POST /api/ai/chat/clear — Clear chat session
router.post('/chat/clear', async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/api/chat/clear`, null, {
      params: { session_id: req.query.session_id || '' },
    });
    res.json(response.data);
  } catch {
    res.json({ message: 'Cleared locally' });
  }
});

// POST /api/ai/transcribe — Voice to text
router.post('/transcribe', upload.single('audio'), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: 'No audio file' });

    const formData = new FormData();
    formData.append('audio', req.file.buffer, {
      filename: req.file.originalname || 'audio.webm',
      contentType: req.file.mimetype,
    });
    formData.append('language', req.body.language || 'auto');

    const response = await axios.post(`${AI_SERVICE_URL}/api/transcribe`, formData, {
      headers: formData.getHeaders(),
      timeout: 60000,
    });
    res.json(response.data);
  } catch (err) {
    res.json({ text: '', error: 'Transcription failed', success: false });
  }
});

// POST /api/ai/recommend — Design recommendations
router.post('/recommend', async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/api/recommend`, req.body, { timeout: 15000 });
    res.json(response.data);
  } catch (err) {
    res.json({ recommendations: 'I can help you find the perfect design! Tell me about the occasion, your style preference, and budget.' });
  }
});

// POST /api/ai/generate-content — Admin content generation
router.post('/generate-content', async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/api/generate-content`, req.body, { timeout: 30000 });
    res.json(response.data);
  } catch (err) {
    res.status(503).json({ message: 'AI service unavailable' });
  }
});

// POST /api/ai/reingest — Re-ingest knowledge base
router.post('/reingest', async (req, res) => {
  try {
    const response = await axios.post(`${AI_SERVICE_URL}/api/reingest`, {}, { timeout: 30000 });
    res.json(response.data);
  } catch (err) {
    res.status(503).json({ message: 'AI service unavailable' });
  }
});

module.exports = router;
