const crypto = require('crypto');

const verifyWebhook = (req, res, next) => {
    const signature = req.headers['x-notchpay-signature'];
    const payload = JSON.stringify(req.body);
    const secret = process.env.NOTCHPAY_WEBHOOK_SECRET;

    if (!signature || !secret) {
        return res.status(400).json({ error: 'Signature manquante' });
    }

    const expectedSignature = crypto
        .createHmac('sha256', secret)
        .update(payload)
        .digest('hex');

    if (signature !== expectedSignature) {
        return res.status(400).json({ error: 'Signature invalide' });
    }

    next();
};

module.exports = { verifyWebhook };
