// Mobile Navigation Toggle
const hamburger = document.querySelector('.hamburger');
const navMenu = document.querySelector('.nav-menu');

hamburger.addEventListener('click', () => {
    navMenu.classList.toggle('active');
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
    });
});

// Smooth Scrolling for anchor links
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            window.scrollTo({
                top: target.offsetTop - 70,
                behavior: 'smooth'
            });
        }
    });
});

// Payment Integration Functions - Traditional Version
async function initiatePayment(productName, amount, useAlternativeMethods = false) {
    // Simple alert-based payment initiation
    alert(`Initiating payment for ${productName} - ₹${amount}.\n\nPlease contact us to complete your payment.`);
}

// Simple payment verification placeholder
function verifyPayment(response) {
    console.log('Payment verification would happen here');
}



// Enhanced UPI Payment Modal
function showUpiPaymentModal(upiApp, upiUrl, productName, amount) {
    // Close the payment options modal
    const paymentModal = document.querySelector('.payment-modal');
    if (paymentModal) {
        paymentModal.remove();
    }
    
    const upiModal = `
        <div class="upi-modal">
            <div class="upi-modal-content">
                <h3>Pay via ${upiApp.toUpperCase()}</h3>
                <p>Amount: ₹${amount}</p>
                <p>For: ${productName}</p>
                
                <div class="upi-instructions">
                    <h4>Payment Instructions:</h4>
                    <ol>
                        <li>Click the button below to open your ${upiApp.toUpperCase()} app</li>
                        <li>Verify the payment details</li>
                        <li>Complete the payment</li>
                        <li>You'll be redirected back after payment</li>
                    </ol>
                </div>
                
                <div class="upi-actions">
                    <button class="btn btn-primary upi-pay-btn" data-url="${upiUrl}">Open ${upiApp.toUpperCase()}</button>
                    <button class="btn btn-outline upi-copy-btn" data-url="${upiUrl}">Copy UPI Link</button>
                    <button class="btn btn-secondary upi-manual-btn">Enter Manual Payment</button>
                </div>
                
                <div class="upi-alternative">
                    <p>Having trouble? <a href="#" class="alternative-payment-link">Try other payment methods</a></p>
                </div>
                
                <button class="close-upi-btn">Cancel</button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', upiModal);
    
    // Add event listeners
    document.querySelector('.upi-pay-btn').addEventListener('click', function() {
        const url = this.getAttribute('data-url');
        window.location.href = url;
    });
    
    document.querySelector('.upi-copy-btn').addEventListener('click', function() {
        const url = this.getAttribute('data-url');
        navigator.clipboard.writeText(url).then(() => {
            alert('UPI link copied to clipboard! You can share this link or paste it in your UPI app.');
        }).catch(err => {
            console.error('Failed to copy: ', err);
            // Fallback for older browsers
            const textArea = document.createElement('textarea');
            textArea.value = url;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('UPI link copied to clipboard!');
        });
    });
    
    document.querySelector('.upi-manual-btn').addEventListener('click', function() {
        document.querySelector('.upi-modal').remove();
        showManualPaymentForm(productName, amount);
    });
    
    document.querySelector('.alternative-payment-link').addEventListener('click', function(e) {
        e.preventDefault();
        document.querySelector('.upi-modal').remove();
        // Show alternative payment methods again
        showAlternativePayment(productName, amount);
    });
    
    document.querySelector('.close-upi-btn').addEventListener('click', function() {
        document.querySelector('.upi-modal').remove();
    });
}

// Enhanced QR Code Payment
function showQrCode(productName, amount) {
    // Close the existing modal
    document.querySelector('.payment-modal').remove();
    
    // Generate UPI QR code URL
    const merchantVPA = 'inspireacademy@upi'; // Replace with your UPI ID
    const upiParams = `pa=${merchantVPA}&pn=Inspire Academy&am=${amount}&cu=INR&tn=${encodeURIComponent(productName)}`;
    const upiUrl = `upi://pay?${upiParams}`;
    
    // Create QR code modal with actual functionality
    const qrModal = `
        <div class="qr-modal">
            <div class="qr-modal-content">
                <h3>Scan QR Code to Pay</h3>
                <p>Amount: ₹${amount}</p>
                <p>For: ${productName}</p>
                
                <div class="qr-placeholder">
                    <div class="qr-code-display">
                        <img src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(upiUrl)}" alt="UPI QR Code" />
                    </div>
                    <p class="qr-instruction">Scan this QR code with any UPI app</p>
                    <p class="qr-apps">(Google Pay, PhonePe, Paytm, BHIM, etc.)</p>
                </div>
                
                <div class="qr-actions">
                    <button class="btn btn-primary" id="download-qr">Download QR Code</button>
                    <button class="btn btn-outline" id="copy-upi-link">Copy UPI Link</button>
                </div>
                
                <div class="manual-entry">
                    <p>Or enter manually in your UPI app:</p>
                    <div class="upi-id-display">
                        <strong>${merchantVPA}</strong>
                        <button class="copy-vpa-btn" data-vpa="${merchantVPA}">📋 Copy</button>
                    </div>
                </div>
                
                <button class="close-qr-btn">Close</button>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', qrModal);
    
    // Add event listeners
    document.querySelector('.close-qr-btn').addEventListener('click', function() {
        document.querySelector('.qr-modal').remove();
    });
    
    document.querySelector('#download-qr').addEventListener('click', function() {
        const qrImg = document.querySelector('.qr-code-display img');
        const link = document.createElement('a');
        link.download = `payment-qr-${Date.now()}.png`;
        link.href = qrImg.src;
        link.click();
    });
    
    document.querySelector('#copy-upi-link').addEventListener('click', function() {
        navigator.clipboard.writeText(upiUrl).then(() => {
            alert('UPI payment link copied to clipboard!');
        }).catch(() => {
            // Fallback
            const textArea = document.createElement('textarea');
            textArea.value = upiUrl;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('UPI link copied!');
        });
    });
    
    document.querySelector('.copy-vpa-btn').addEventListener('click', function() {
        const vpa = this.getAttribute('data-vpa');
        navigator.clipboard.writeText(vpa).then(() => {
            alert('UPI ID copied to clipboard!');
        }).catch(() => {
            const textArea = document.createElement('textarea');
            textArea.value = vpa;
            document.body.appendChild(textArea);
            textArea.select();
            document.execCommand('copy');
            document.body.removeChild(textArea);
            alert('UPI ID copied!');
        });
    });
}

// Manual Payment Form
function showManualPaymentForm(productName, amount) {
    const manualForm = `
        <div class="manual-payment-modal">
            <div class="manual-payment-content">
                <h3>Manual Payment</h3>
                <p>Please make payment of ₹${amount} for ${productName}</p>
                
                <div class="payment-instructions">
                    <h4>Payment Details:</h4>
                    <p><strong>UPI ID:</strong> inspireacademy@upi</p>
                    <p><strong>Bank Account:</strong> [Add your bank details]</p>
                    <p><strong>IFSC Code:</strong> [Add IFSC code]</p>
                </div>
                
                <form class="manual-payment-form">
                    <div class="form-group">
                        <label for="transaction-id">Transaction ID/UTR Number:</label>
                        <input type="text" id="transaction-id" name="transactionId" required placeholder="Enter transaction reference">
                    </div>
                    
                    <div class="form-group">
                        <label for="payment-method">Payment Method Used:</label>
                        <select id="payment-method" name="paymentMethod" required>
                            <option value="">Select payment method</option>
                            <option value="gpay">Google Pay</option>
                            <option value="phonepe">PhonePe</option>
                            <option value="paytm">Paytm</option>
                            <option value="bhim">BHIM UPI</option>
                            <option value="bank-transfer">Bank Transfer</option>
                            <option value="cash">Cash Deposit</option>
                        </select>
                    </div>
                    
                    <div class="form-group">
                        <label for="payment-date">Payment Date:</label>
                        <input type="date" id="payment-date" name="paymentDate" required>
                    </div>
                    
                    <div class="form-group">
                        <label for="customer-name">Your Name:</label>
                        <input type="text" id="customer-name" name="customerName" required placeholder="Enter your full name">
                    </div>
                    
                    <div class="form-group">
                        <label for="customer-phone">Phone Number:</label>
                        <input type="tel" id="customer-phone" name="customerPhone" required placeholder="Enter your phone number">
                    </div>
                    
                    <div class="form-actions">
                        <button type="submit" class="btn btn-primary">Submit Payment Details</button>
                        <button type="button" class="btn btn-outline" id="cancel-manual-payment">Cancel</button>
                    </div>
                </form>
                
                <div class="support-info">
                    <p>After submitting, our team will verify your payment and confirm your order.</p>
                    <p>For immediate assistance, call: +91 98765 43210</p>
                </div>
            </div>
        </div>
    `;
    
    document.body.insertAdjacentHTML('beforeend', manualForm);
    
    // Set today's date as default
    document.getElementById('payment-date').valueAsDate = new Date();
    
    // Add event listeners
    document.querySelector('.manual-payment-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const formData = new FormData(this);
        const paymentData = {
            productName: productName,
            amount: amount,
            transactionId: formData.get('transactionId'),
            paymentMethod: formData.get('paymentMethod'),
            paymentDate: formData.get('paymentDate'),
            customerName: formData.get('customerName'),
            customerPhone: formData.get('customerPhone')
        };
        
        // In a real implementation, you would send this to your server
        console.log('Manual payment submitted:', paymentData);
        
        alert(`Thank you ${paymentData.customerName}! Your payment details have been submitted. Our team will verify and confirm your order shortly.`);
        
        // Close modal
        document.querySelector('.manual-payment-modal').remove();
    });
    
    document.getElementById('cancel-manual-payment').addEventListener('click', function() {
        document.querySelector('.manual-payment-modal').remove();
    });
}