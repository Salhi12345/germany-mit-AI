export function validateChatRequest(req, res, next) {
    const { message, mode } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
        return res.status(400).json({ error: 'Message is required and must be a non-empty string.' });
    }

    if (!mode || typeof mode !== 'string' || mode.trim().length === 0) {
        return res.status(400).json({ error: 'Mode is required.' });
    }

    // Sanitize (basic)
    req.body.message = message.trim();
    req.body.mode = mode.trim();

    next();
}