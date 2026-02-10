// Debug version to test button functionality
console.log('Script loaded');

// Wait for DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('DOM Content Loaded');
    
    // Check if buttons exist
    const buyButtons = document.querySelectorAll('.btn-buy');
    const enrollButtons = document.querySelectorAll('.btn-enroll');
    
    console.log('Found buy buttons:', buyButtons.length);
    console.log('Found enroll buttons:', enrollButtons.length);
    
    // Test if we can find the buttons
    buyButtons.forEach((button, index) => {
        console.log(`Buy button ${index}:`, button.textContent);
        button.style.border = '2px solid red'; // Visual indicator
    });
    
    enrollButtons.forEach((button, index) => {
        console.log(`Enroll button ${index}:`, button.textContent);
        button.style.border = '2px solid blue'; // Visual indicator
    });
    
    // Add click handlers
    buyButtons.forEach((button, index) => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Buy button clicked!');
            alert('Buy button clicked! This proves the JavaScript is working.');
        });
    });
    
    enrollButtons.forEach((button, index) => {
        button.addEventListener('click', function(e) {
            e.preventDefault();
            console.log('Enroll button clicked!');
            alert('Enroll button clicked! This proves the JavaScript is working.');
        });
    });
    
    console.log('Event listeners attached');
});