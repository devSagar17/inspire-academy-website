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

// Payment Integration Functions - Working Version with Correct Endpoints
async function initiatePayment(productName, amount, useAlternativeMethods = false) {
    console.log('Initiating payment for:', productName, 'Amount:', amount);
    
    try {
        // Create an order on the server
        const orderResponse = await fetch('http://localhost:3001/create-order', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                amount: amount,
                currency: 'INR',
                productName: productName,
                notes: {
                    product: productName
                }
            })
        });
        
        const orderData = await orderResponse.json();
        console.log('Order created:', orderData);
        
        if (!orderData.success) {
            throw new Error('Failed to create order');
        }
        
        // Prepare payment options for Razorpay
        const options = {
            key: orderData.key,
            amount: orderData.amount,
            currency: orderData.currency,
            name: "Inspire Academy",
            description: productName,
            image: "./images/logo.png",
            order_id: orderData.orderId,
            handler: function(response) {
                // Payment successful
                alert(`Payment successful!\nOrder ID: ${response.razorpay_order_id}\nPayment ID: ${response.razorpay_payment_id}`);
                
                // Verify payment with server
                verifyPayment(response, productName);
            },
            prefill: {
                name: "",
                email: "",
                contact: ""
            },
            notes: {
                product: productName
            },
            theme: {
                color: "#2c5282"
            }
        };
        
        // Open Razorpay checkout
        const rzp = new Razorpay(options);
        rzp.open();
        
        // Handle payment failure
        rzp.on('payment.failed', function(response) {
            alert(`Payment failed!\nError: ${response.error.description}`);
            console.log('Payment failed:', response);
        });
        
    } catch (error) {
        console.error('Error initiating payment:', error);
        alert('Error initiating payment. Please try again.');
    }
}

// Payment verification function
async function verifyPayment(response, productName) {
    try {
        const paymentData = {
            razorpay_order_id: response.razorpay_order_id,
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_signature: response.razorpay_signature,
            product_name: productName
        };
        
        console.log('Verifying payment:', paymentData);
        
        const verifyResponse = await fetch('http://localhost:3001/verify-payment', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(paymentData)
        });
        
        const verifyResult = await verifyResponse.json();
        
        if(verifyResult.success) {
            alert('Order confirmed! Thank you for your purchase. You will receive a confirmation email shortly.');
        } else {
            alert('Payment verification failed. Please contact support with your payment ID: ' + response.razorpay_payment_id);
        }
    } catch (error) {
        console.error('Error verifying payment:', error);
        alert('Error verifying payment. Please contact support.');
    }
}

// Buy button functionality
document.querySelectorAll('.btn-buy').forEach(button => {
    button.addEventListener('click', function() {
        // Get book details
        const bookCard = this.closest('.book-card');
        const bookTitle = bookCard.querySelector('h3').textContent;
        const bookPriceText = bookCard.querySelector('.price').textContent;
        
        // Extract numeric value from price (remove ₹ and any commas)
        const bookPrice = parseFloat(bookPriceText.replace(/[₹,]/g, ''));
        
        // Initiate payment for book purchase
        initiatePayment(bookTitle, bookPrice);
    });
});

// Enroll button functionality
document.querySelectorAll('.btn-enroll').forEach(button => {
    button.addEventListener('click', function() {
        // Get course details
        const courseCard = this.closest('.course-card');
        const courseTitle = courseCard.querySelector('h3').textContent;
        const coursePriceText = courseCard.querySelector('.price').textContent;
        
        // Extract numeric value from price (remove ₹ and any commas)
        const coursePrice = parseFloat(coursePriceText.replace(/[₹,]/g, ''));
        
        // Initiate payment for course enrollment
        initiatePayment(courseTitle, coursePrice);
    });
});

// Form submission for contact section (if added later)
function submitContactForm(event) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData);
    
    // Validate form data
    if (!data.name || !data.email || !data.message) {
        alert('Please fill in all required fields.');
        return;
    }
    
    // Simulate form submission
    alert('Thank you for contacting us! We will get back to you soon.');
    event.target.reset();
}

// Scroll animation for elements
function animateOnScroll() {
    const elements = document.querySelectorAll('.book-card, .course-card, .testimonial, .achievement, .stat, .highlight');
    
    elements.forEach(element => {
        const elementPosition = element.getBoundingClientRect().top;
        const screenPosition = window.innerHeight / 1.3;
        
        if (elementPosition < screenPosition) {
            element.style.opacity = '1';
            element.style.transform = 'translateY(0)';
        }
    });
}

// Set up scroll event listener
window.addEventListener('scroll', animateOnScroll);

// Initialize animations
document.addEventListener('DOMContentLoaded', function() {
    // Initially hide elements for animation
    const animatedElements = document.querySelectorAll('.book-card, .course-card, .testimonial, .achievement, .stat, .highlight');
    
    animatedElements.forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });
    
    // Trigger initial animation check
    setTimeout(animateOnScroll, 100);
});

// YouTube subscribe button functionality
document.addEventListener('DOMContentLoaded', function() {
    const youtubeBtn = document.querySelector('.btn-youtube');
    if (youtubeBtn) {
        youtubeBtn.addEventListener('click', function(e) {
            e.preventDefault();
            // In a real implementation, this would redirect to the YouTube channel
            window.open('https://www.youtube.com/channel/your-channel-id', '_blank');
        });
    }
});

// AI Chatbot Functionality
const chatbotContainer = document.querySelector('.chatbot-container');
const chatbotTrigger = document.querySelector('.chatbot-trigger');
const chatbotClose = document.querySelector('.chatbot-close');
const chatbotInput = document.querySelector('.chatbot-input');
const chatbotSend = document.querySelector('.chatbot-send');
const chatbotMessages = document.querySelector('.chatbot-messages');

// Toggle chatbot visibility
chatbotTrigger.addEventListener('click', () => {
    chatbotContainer.classList.add('active');
});

chatbotClose.addEventListener('click', () => {
    chatbotContainer.classList.remove('active');
});

// Send message when clicking send button
chatbotSend.addEventListener('click', sendMessage);

// Send message when pressing Enter
chatbotInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        sendMessage();
    }
});

function sendMessage() {
    const message = chatbotInput.value.trim();
    
    if (message) {
        // Add user message to chat
        addMessage(message, 'user');
        
        // Clear input
        chatbotInput.value = '';
        
        // Generate bot response after a short delay
        setTimeout(() => {
            const response = generateBotResponse(message);
            addMessage(response, 'bot');
            
            // Auto-scroll to bottom
            chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
        }, 500);
    }
}

function addMessage(text, sender) {
    const messageDiv = document.createElement('div');
    messageDiv.classList.add('message');
    messageDiv.classList.add(sender === 'user' ? 'user-message' : 'bot-message');
    
    const messageParagraph = document.createElement('p');
    messageParagraph.textContent = text;
    messageDiv.appendChild(messageParagraph);
    
    chatbotMessages.appendChild(messageDiv);
    
    // Auto-scroll to bottom
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
}

function generateBotResponse(userMessage) {
    // Convert message to lowercase for easier matching
    const lowerMessage = userMessage.toLowerCase();
    
    // Common questions about the institute
    if (lowerMessage.includes('hello') || lowerMessage.includes('hi') || lowerMessage.includes('hey')) {
        return "Hello! Welcome to Inspire Academy. How can I assist you today?";
    }
    
    if (lowerMessage.includes('course') || lowerMessage.includes('program') || lowerMessage.includes('class')) {
        return "We offer comprehensive courses in Engineering Entrance (JEE Main, JEE Advanced), Medical Entrance (NEET), Civil Services, and School Curriculum. Our courses include live classes, recorded sessions, practice materials, and 24/7 doubt resolution. Would you like details about a specific course?";
    }
    
    if (lowerMessage.includes('book') || lowerMessage.includes('publication') || lowerMessage.includes('published')) {
        return "We have published 5+ best-selling books covering Mathematics, Physics, Chemistry, and Biology for competitive exams. Our books include concept explanations, solved examples, and practice questions. You can purchase them from our website.";
    }
    
    if (lowerMessage.includes('fee') || lowerMessage.includes('price') || lowerMessage.includes('cost') || lowerMessage.includes('payment')) {
        return "Our course fees vary by program: JEE Main Crash Course is ₹14,999, NEET Foundation is ₹24,999, CBSE Board Excellence is ₹9,999, and UPSC Prelims Masterclass is ₹19,999. We accept payments via UPI, Cards, Net Banking, Google Pay, PhonePe, Paytm, and QR codes.";
    }
    
    if (lowerMessage.includes('timing') || lowerMessage.includes('schedule') || lowerMessage.includes('batch')) {
        return "We offer flexible batch timings including morning, evening, and weekend batches. We also have online classes available 24/7. Live classes are scheduled based on student preferences and exam timelines.";
    }
    
    if (lowerMessage.includes('teacher') || lowerMessage.includes('faculty') || lowerMessage.includes('instructor')) {
        return "Our faculty consists of experienced educators with 15+ years of teaching experience. They specialize in competitive exam preparation and have helped 10,000+ students achieve their goals.";
    }
    
    if (lowerMessage.includes('result') || lowerMessage.includes('success') || lowerMessage.includes('performance') || lowerMessage.includes('selection')) {
        return "We have a 95% success rate with 500+ selections in top colleges. Over 10,000 students have been mentored by our faculty, and we have 50,000+ YouTube subscribers benefiting from our free content.";
    }
    
    if (lowerMessage.includes('contact') || lowerMessage.includes('phone') || lowerMessage.includes('email') || lowerMessage.includes('address')) {
        return "You can reach us at: Email: info@inspireacademy.in, Phone: +91 98765 43210, Address: Mumbai, Maharashtra. You can also fill out the contact form on our website.";
    }
    
    if (lowerMessage.includes('online') || lowerMessage.includes('offline') || lowerMessage.includes('mode')) {
        return "We offer courses in Online, Offline, and Hybrid modes. Online classes include live sessions and recorded content. Offline classes are held at our centers. Hybrid combines both approaches for maximum flexibility.";
    }
    
    if (lowerMessage.includes('free') || lowerMessage.includes('demo') || lowerMessage.includes('trial')) {
        return "Yes! We offer free demo classes and have extensive free content on our YouTube channel with 50,000+ subscribers. You can also access free sample materials on our website.";
    }
    
    if (lowerMessage.includes('refund') || lowerMessage.includes('cancel') || lowerMessage.includes('policy')) {
        return "We have a 7-day refund policy for courses. Books can be returned within 5 days if unused. Please contact our support team for any cancellation requests.";
    }
    
    if (lowerMessage.includes('syllabus') || lowerMessage.includes('curriculum') || lowerMessage.includes('topics')) {
        return "Our curriculum covers complete syllabi for respective exams including NCERT fundamentals and advanced topics. We provide chapter-wise study materials, practice papers, and revision notes.";
    }
    
    if (lowerMessage.includes('certificate') || lowerMessage.includes('certification')) {
        return "Yes, we provide certificates of completion for all our courses. These certificates are recognized by educational institutions and can be used for skill validation.";
    }
    
    if (lowerMessage.includes('placement') || lowerMessage.includes('job') || lowerMessage.includes('career')) {
        return "While we primarily focus on entrance exam preparation, our courses strengthen foundational knowledge that helps in career advancement. Many of our students pursue careers in engineering, medicine, civil services, and research.";
    }
    
    if (lowerMessage.includes('thank') || lowerMessage.includes('thanks')) {
        return "You're welcome! Is there anything else I can help you with regarding our courses or books?";
    }
    
    if (lowerMessage.includes('bye') || lowerMessage.includes('goodbye') || lowerMessage.includes('exit')) {
        return "Thank you for visiting Inspire Academy! Feel free to explore our courses and books section to find what you're looking for. Have a great day!";
    }
    
    // Default response
    return "Thank you for your question! Our team will get back to you shortly. In the meantime, you can browse our courses and books section to find what you're looking for. You can also contact us at info@inspireacademy.in for immediate assistance.";
}