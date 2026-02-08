// server.js - Server-side code for Razorpay payment verification
// NOTE: This is for demonstration purposes only. In production, use your preferred backend framework.

const express = require('express');
const crypto = require('crypto');
const app = express();

// Middleware to parse JSON
app.use(express.json());

// Razorpay credentials (use environment variables in production)
const RAZORPAY_KEY_ID = process.env.RAZORPAY_KEY_ID || 'rzp_test_SDdGZizAZtmI78';
const RAZORPAY_KEY_SECRET = process.env.RAZORPAY_KEY_SECRET || 'iGUJbOB1ggTVKg6STtKThFyJ';

// Endpoint to create a payment order
app.post('/create-order', async (req, res) => {
    const { amount, currency = 'INR', notes = {} } = req.body;
    
    try {
        // In a real implementation, you would call Razorpay API to create an order
        // This is a simplified example
        
        // Generate a mock order ID (in real implementation, call Razorpay API)
        const orderId = 'order_' + Date.now();
        
        // In production, you would make an API call to Razorpay like this:
        /*
        const razorpay = require('razorpay');
        const instance = new razorpay({
            key_id: RAZORPAY_KEY_ID,
            key_secret: RAZORPAY_KEY_SECRET
        });
        
        const options = {
            amount: amount * 100, // amount in paise
            currency: currency,
            receipt: `receipt_${Date.now()}`,
            notes: notes
        };
        
        const order = await instance.orders.create(options);
        */
        
        res.json({
            success: true,
            orderId: orderId,
            key: RAZORPAY_KEY_ID,
            amount: amount * 100, // sending in paise for frontend
            currency: currency
        });
    } catch (error) {
        console.error('Error creating order:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating order',
            error: error.message
        });
    }
});

// Endpoint to verify payment
app.post('/verify-payment', (req, res) => {
    const { razorpay_order_id, razorpay_payment_id, razorpay_signature } = req.body;

    try {
        // Create the expected signature
        const body = razorpay_order_id + "|" + razorpay_payment_id;
        const expectedSignature = crypto
            .createHmac('sha256', RAZORPAY_KEY_SECRET)
            .update(body.toString())
            .digest('hex');

        // Compare signatures
        const isSignatureValid = expectedSignature === razorpay_signature;

        if (isSignatureValid) {
            // Payment is verified
            res.json({
                success: true,
                message: 'Payment verified successfully',
                orderId: razorpay_order_id,
                paymentId: razorpay_payment_id
            });

            // Here you would typically:
            // 1. Update your database with the payment status
            // 2. Send confirmation emails
            // 3. Process the order (deliver digital goods, etc.)
            console.log(`Payment verified for order: ${razorpay_order_id}, payment: ${razorpay_payment_id}`);
        } else {
            // Invalid signature
            res.status(400).json({
                success: false,
                message: 'Payment verification failed',
                error: 'Invalid signature'
            });
        }
    } catch (error) {
        console.error('Error verifying payment:', error);
        res.status(500).json({
            success: false,
            message: 'Error verifying payment',
            error: error.message
        });
    }
});

// Simple endpoint to test the server
app.get('/', (req, res) => {
    res.send(`
        <h1>Inspire Academy Payment Server</h1>
        <p>Server is running and ready to process payments.</p>
        <p>Endpoints:</p>
        <ul>
            <li>POST /create-order - Create a payment order</li>
            <li>POST /verify-payment - Verify a payment</li>
        </ul>
    `);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
    console.log('Razorpay integration ready with test keys');
    console.log('Key ID:', RAZORPAY_KEY_ID);
    console.log('Key Secret: [HIDDEN FOR SECURITY]');
});

module.exports = app;