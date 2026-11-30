const express = require('express');
const app = express();

// Middleware to parse JSON bodies
app.use(express.json());

// Simple health check
app.get('/health', (req, res) => {
  res.json({ status: 'UP', service: 'mock-amex' });
});

// Mock AMEX referral endpoint
app.post('/referrals', (req, res) => {
    const body = req.body;
    const referral = body.data[0];

    // Validate outer request structure
    if (!body || !Array.isArray(body.data) || body.data.length === 0) {
        return res.status(400).json({
            errorCode: 'VALIDATION_ERROR',
            message: 'data must contain at least one referral',
        });
    }

  // Basic validation: check referralId exists
    if (!referral || !referral.referralId) {
        return res.status(400).json({
            errorCode: 'VALIDATION_ERROR',
            message: 'referralId is mandatory in AMEX mock',
        });
    }

    //ADD OTHER VALIDATION CHECKS BASED ON EXCEL

  // Simulate success response
    const response = {
        status: 'ACCEPTED',
        amexReferenceId: 'AMEX-' + Math.floor(Math.random() * 1000000),
        originalReferralId: referral.referralId,
        receivedAt: new Date().toISOString(),
    };

    console.log('Mock AMEX received referral:', {
        referralId: referral.referralId,
        customer: referral.companyName
    });

    res.status(200).json(response);
});

// Optional: simulate an error endpoint
app.post('/referrals-error', (req, res) => {
    res.status(500).json({
        errorCode: 'AMEX_INTERNAL_ERROR',
        message: 'Simulated AMEX error',
    });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Mock AMEX server listening on http://localhost:${PORT}`);
});
