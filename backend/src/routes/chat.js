const express = require('express');
const pool = require('../db');
const auth = require('../middleware/auth');
const { getAIResponse } = require('../services/ai');
const router = express.Router();

// GET /api/chat/conversations
router.get('/conversations', auth, async (req, res) => {
  try {
    const r = await pool.query(
      'SELECT id, title, created_at, updated_at FROM ai.conversations WHERE user_id=$1 ORDER BY updated_at DESC',
      [req.user.id]
    );
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/chat/conversations
router.post('/conversations', auth, async (req, res) => {
  try {
    const r = await pool.query(
      'INSERT INTO ai.conversations (user_id, title) VALUES ($1, $2) RETURNING *',
      [req.user.id, req.body.title || 'New Chat']
    );
    res.json(r.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/chat/conversations/:id
router.delete('/conversations/:id', auth, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM ai.conversations WHERE id=$1 AND user_id=$2',
      [req.params.id, req.user.id]
    );
    res.json({ deleted: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/chat/conversations/:id/messages
router.get('/conversations/:id/messages', auth, async (req, res) => {
  try {
    const conv = await pool.query(
      'SELECT id FROM ai.conversations WHERE id=$1 AND user_id=$2',
      [req.params.id, req.user.id]
    );
    if (conv.rows.length === 0) return res.status(404).json({ error: 'Not found' });

    const r = await pool.query(
      'SELECT id, role, content, created_at FROM ai.messages WHERE conversation_id=$1 ORDER BY created_at ASC',
      [req.params.id]
    );
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/chat — send message, get REAL AI response, save both
router.post('/', auth, async (req, res) => {
  const { message, conversationId } = req.body;
  if (!message || !message.trim()) {
    return res.status(400).json({ error: 'Message is required' });
  }

  try {
    let convId = conversationId;

    if (!convId) {
      const title = message.trim().slice(0, 50);
      const c = await pool.query(
        'INSERT INTO ai.conversations (user_id, title) VALUES ($1, $2) RETURNING id',
        [req.user.id, title]
      );
      convId = c.rows[0].id;
    }

    const hist = await pool.query(
      'SELECT role, content FROM ai.messages WHERE conversation_id=$1 ORDER BY created_at ASC',
      [convId]
    );

    const userMsg = await pool.query(
      'INSERT INTO ai.messages (conversation_id, role, content) VALUES ($1, $2, $3) RETURNING *',
      [convId, 'user', message.trim()]
    );

    const aiText = await getAIResponse(message.trim(), hist.rows);

    const aiMsg = await pool.query(
      'INSERT INTO ai.messages (conversation_id, role, content) VALUES ($1, $2, $3) RETURNING *',
      [convId, 'assistant', aiText]
    );

    res.json({
      conversationId: convId,
      userMessage: userMsg.rows[0],
      aiMessage: aiMsg.rows[0]
    });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/chat/save
router.post('/save', auth, async (req, res) => {
  const { content, label } = req.body;
  if (!content) return res.status(400).json({ error: 'Content required' });

  try {
    const r = await pool.query(
      'INSERT INTO ai.saved_outputs (user_id, label, content) VALUES ($1, $2, $3) RETURNING *',
      [req.user.id, label || 'Saved Output', content]
    );
    res.json(r.rows[0]);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/chat/saved
router.get('/saved', auth, async (req, res) => {
  try {
    const r = await pool.query(
      'SELECT id, label, content, created_at FROM ai.saved_outputs WHERE user_id=$1 ORDER BY created_at DESC',
      [req.user.id]
    );
    res.json(r.rows);
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

// DELETE /api/chat/saved/:id
router.delete('/saved/:id', auth, async (req, res) => {
  try {
    await pool.query(
      'DELETE FROM ai.saved_outputs WHERE id=$1 AND user_id=$2',
      [req.params.id, req.user.id]
    );
    res.json({ deleted: true });
  } catch (e) {
    console.error(e);
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;