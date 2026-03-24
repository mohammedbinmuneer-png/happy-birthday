// Screen Management
let currentScreen = 1;

function nextScreen(screenNum) {
    const screens = document.querySelectorAll('.screen');
    screens.forEach(s => s.classList.remove('active'));
    
    document.getElementById(`screen-${screenNum}`).classList.add('active');
    currentScreen = screenNum;
    
    // Reset gifts if looping back to start
    if (screenNum === 1) {
        giftsOpened = 0;
        document.querySelectorAll('.gift').forEach(g => g.classList.remove('opened'));
        document.getElementById('to-cake').classList.add('hidden');
    }
}

// Particle System (Rising Hearts)
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 20;

    for (let i = 0; i < particleCount; i++) {
        setTimeout(() => {
            const particle = document.createElement('div');
            particle.classList.add('heart-particle');
            
            // Randomize position and animation properties
            const left = Math.random() * 100;
            const size = Math.random() * 0.5 + 0.5; // 0.5 to 1.0 scale
            const duration = Math.random() * 10 + 5; // 5s to 15s
            
            particle.style.left = `${left}%`;
            particle.style.transform = `scale(${size})`;
            particle.style.animationDuration = `${duration}s`;
            
            container.appendChild(particle);

            // Re-create particle after it goes off screen
            setTimeout(() => {
                particle.remove();
                createSingleParticle();
            }, duration * 1000);
            
        }, Math.random() * 5000);
    }
}

function createSingleParticle() {
    const container = document.getElementById('particles');
    const particle = document.createElement('div');
    particle.classList.add('heart-particle');
    
    const left = Math.random() * 100;
    const size = Math.random() * 0.5 + 0.5;
    const duration = Math.random() * 10 + 5;
    
    particle.style.left = `${left}%`;
    particle.style.transform = `scale(${size})`;
    particle.style.animationDuration = `${duration}s`;
    
    container.appendChild(particle);
    
    setTimeout(() => {
        particle.remove();
        createSingleParticle();
    }, duration * 1000);
}

// Gift Logic & Confetti
let giftsOpened = 0;

function openGift(element) {
    if (element.classList.contains('opened')) return;
    
    element.classList.add('opened');
    giftsOpened++;
    
    createConfetti(element.getBoundingClientRect());
    
    if (giftsOpened === 3) {
        document.getElementById('to-cake').classList.remove('hidden');
    }
}

function createConfetti(rect) {
    const container = document.getElementById('confetti-container');
    const colors = ['#FFC0CB', '#FFFFFF', '#F08080', '#FFD700', '#87CEEB', '#98FB98'];
    
    for (let i = 0; i < 40; i++) {
        const confetti = document.createElement('div');
        confetti.classList.add('confetti');
        
        // Starting position near the clicked gift
        const startX = rect.left + rect.width / 2 + (Math.random() - 0.5) * 50;
        const startY = rect.top + rect.height / 2;
        
        confetti.style.left = `${startX}px`;
        confetti.style.top = `${startY}px`;
        confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        
        // Randomize fall animation
        const duration = Math.random() * 2 + 1.5;
        confetti.style.animationDuration = `${duration}s`;
        
        container.appendChild(confetti);
        
        // Cleanup
        setTimeout(() => {
            confetti.remove();
        }, duration * 1000);
    }
}

// Modal Logic
function showSurprise() {
    const modal = document.getElementById('surprise-modal');
    modal.style.display = "block";
}

function closeSurprise() {
    const modal = document.getElementById('surprise-modal');
    modal.style.display = "none";
}

// Close modal when clicking outside the image
window.onclick = function(event) {
    const modal = document.getElementById('surprise-modal');
    if (event.target == modal) {
        modal.style.display = "none";
    }
}

// Initialize
window.onload = () => {
    createParticles();
};
