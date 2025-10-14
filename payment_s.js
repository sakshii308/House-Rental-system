// Generate random transaction data
function generateTransactionData() {
    // Generate random transaction ID
    const transactionId = 'TXN_' + Math.random().toString(36).substr(2, 9).toUpperCase();
    
    // Generate random amount between $50 and $500
    const amount = (Math.random() * 450 + 50).toFixed(2);
    
    // Get current date and time
    const now = new Date();
    const dateTime = now.toLocaleString('en-US', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
    });

    return {
        transactionId,
        amount,
        dateTime
    };
}

// Update receipt with generated data
function updateReceipt() {
    const transactionData = generateTransactionData();
    
    document.getElementById('transaction-id').textContent = transactionData.transactionId;
    document.getElementById('amount').textContent = '$' + transactionData.amount;
    document.getElementById('date-time').textContent = transactionData.dateTime;
}

// Print receipt function
function printReceipt() {
    window.print();
}

// Go back to home function
function goHome() {
    // Change this URL to your actual home page
    window.location.href = 'index.html';
}

// Add confetti effect for celebration
function celebrate() {
    // Simple confetti effect
    const colors = ['#28a745', '#007bff', '#6f42c1', '#e83e8c'];
    const confettiCount = 50;
    
    for (let i = 0; i < confettiCount; i++) {
        const confetti = document.createElement('div');
        confetti.style.position = 'fixed';
        confetti.style.width = '10px';
        confetti.style.height = '10px';
        confetti.style.background = colors[Math.floor(Math.random() * colors.length)];
        confetti.style.borderRadius = '50%';
        confetti.style.left = Math.random() * 100 + 'vw';
        confetti.style.top = '-10px';
        confetti.style.opacity = '0.8';
        confetti.style.zIndex = '9999';
        document.body.appendChild(confetti);
        
        // Animate confetti
        const animation = confetti.animate([
            { transform: 'translateY(0) rotate(0deg)', opacity: 0.8 },
            { transform: `translateY(${window.innerHeight + 100}px) rotate(${360 * Math.random()}deg)`, opacity: 0 }
        ], {
            duration: 2000 + Math.random() * 2000,
            easing: 'cubic-bezier(0.1, 0.8, 0.3, 1)'
        });
        
        // Remove confetti after animation
        animation.onfinish = () => confetti.remove();
    }
}

// Initialize when page loads
document.addEventListener('DOMContentLoaded', function() {
    // Update receipt with random data
    updateReceipt();
    
    // Start celebration
    celebrate();
    
    // Add click sound effect for buttons
    const buttons = document.querySelectorAll('.btn');
    buttons.forEach(button => {
        button.addEventListener('click', function() {
            // Simple click sound simulation
            const audioContext = new (window.AudioContext || window.webkitAudioContext)();
            const oscillator = audioContext.createOscillator();
            const gainNode = audioContext.createGain();
            
            oscillator.connect(gainNode);
            gainNode.connect(audioContext.destination);
            
            oscillator.frequency.value = 800;
            oscillator.type = 'sine';
            
            gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
            gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.2);
            
            oscillator.start(audioContext.currentTime);
            oscillator.stop(audioContext.currentTime + 0.2);
        });
    });
});

// Add keyboard shortcuts
document.addEventListener('keydown', function(event) {
    // Press 'P' to print
    if (event.key === 'p' || event.key === 'P') {
        event.preventDefault();
        printReceipt();
    }
    
    // Press 'H' to go home
    if (event.key === 'h' || event.key === 'H') {
        event.preventDefault();
        goHome();
    }
    
    // Press 'R' to regenerate receipt
    if (event.key === 'r' || event.key === 'R') {
        event.preventDefault();
        updateReceipt();
        celebrate();
    }
});