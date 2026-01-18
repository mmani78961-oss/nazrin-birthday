document.addEventListener('DOMContentLoaded', function() {
    // Elements
    const surpriseBtn = document.getElementById('surpriseBtn');
    const birthdayMessage = document.getElementById('birthdayMessage');
    const countdownElement = document.getElementById('countdown');
    const confettiContainer = document.getElementById('confetti-container');
    const birthdayAudio = document.getElementById('birthdayAudio');
    const musicBtn = document.getElementById('musicBtn');
    
    // Set birthday date (Update with your friend's birthday)
    const birthdayDate = new Date();
    birthdayDate.setDate(birthdayDate.getDate() + 1); // Set to tomorrow for demo
    birthdayDate.setHours(0, 0, 0, 0);
    
    // Countdown Timer
    function updateCountdown() {
        const now = new Date();
        const timeDiff = birthdayDate - now;
        
        if (timeDiff <= 0) {
            countdownElement.innerHTML = '<div class="countdown-item">🎉 Happy Birthday! 🎉</div>';
            return;
        }
        
        const days = Math.floor(timeDiff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeDiff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeDiff % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeDiff % (1000 * 60)) / 1000);
        
        countdownElement.innerHTML = `
            <div class="countdown-item">${days}<br><small>Days</small></div>
            <div class="countdown-item">${hours}<br><small>Hours</small></div>
            <div class="countdown-item">${minutes}<br><small>Minutes</small></div>
            <div class="countdown-item">${seconds}<br><small>Seconds</small></div>
        `;
    }
    
    // Create Confetti
    function createConfetti() {
        const colors = ['#ff6b6b', '#4ecdc4', '#ffe66d', '#ff8e53', '#667eea'];
        
        for (let i = 0; i < 150; i++) {
            const confetti = document.createElement('div');
            confetti.className = 'confetti';
            
            // Random properties
            confetti.style.left = Math.random() * 100 + 'vw';
            confetti.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
            confetti.style.width = Math.random() * 10 + 5 + 'px';
            confetti.style.height = Math.random() * 10 + 5 + 'px';
            confetti.style.opacity = Math.random() + 0.5;
            
            // Animation
            confetti.style.animationDuration = Math.random() * 3 + 2 + 's';
            confetti.style.animationDelay = Math.random() * 5 + 's';
            
            confettiContainer.appendChild(confetti);
            
            // Remove after animation
            setTimeout(() => confetti.remove(), 7000);
        }
    }
    
    // Surprise Button Click
    surpriseBtn.addEventListener('click', function() {
        // Show birthday message
        birthdayMessage.classList.remove('hidden');
        
        // Create confetti
        createConfetti();
        
        // Play birthday music
        birthdayAudio.play().catch(e => console.log("Autoplay prevented:", e));
        
        // Scroll to message
        birthdayMessage.scrollIntoView({ behavior: 'smooth' });
        
        // Change button text
        this.innerHTML = '<i class="fas fa-heart"></i> Surprise Activated!';
        this.disabled = true;
        
        // Create more confetti every 3 seconds
        setInterval(createConfetti, 3000);
    });
    
    // Music Control
    let isPlaying = false;
    musicBtn.addEventListener('click', function() {
        if (isPlaying) {
            birthdayAudio.pause();
            this.innerHTML = '<i class="fas fa-music"></i> Play Music';
        } else {
            birthdayAudio.play().catch(e => console.log("Play prevented:", e));
            this.innerHTML = '<i class="fas fa-pause"></i> Pause Music';
        }
        isPlaying = !isPlaying;
    });
    
    // Initialize
    updateCountdown();
    setInterval(updateCountdown, 1000);
    
    // Add floating balloons effect
    function createBalloons() {
        const balloon = document.createElement('div');
        balloon.innerHTML = '🎈';
        balloon.style.position = 'fixed';
        balloon.style.fontSize = '30px';
        balloon.style.left = Math.random() * 100 + 'vw';
        balloon.style.bottom = '-50px';
        balloon.style.animation = `floatUp ${Math.random() * 5 + 5}s linear forwards`;
        document.body.appendChild(balloon);
        
        setTimeout(() => balloon.remove(), 8000);
    }
    
    // Add CSS for balloon animation
    const style = document.createElement('style');
    style.textContent = `
        @keyframes floatUp {
            to {
                transform: translateY(-100vh) rotate(360deg);
                opacity: 0;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Create balloons periodically
    setInterval(createBalloons, 2000);
    
    // Typewriter effect for title
    const title = "Happy Birthday Nazrin!";
    let titleIndex = 0;
    const titleElement = document.querySelector('.main-title .highlight');
    
    function typeWriter() {
        if (titleIndex < title.length) {
            titleElement.textContent += title.charAt(titleIndex);
            titleIndex++;
            setTimeout(typeWriter, 100);
        }
    }
    
    // Start typewriter after 1 second
    setTimeout(() => {
        titleElement.textContent = '';
        typeWriter();
    }, 1000);
});