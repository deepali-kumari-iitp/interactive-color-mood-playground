class MoodPlayground {
    constructor() {
        this.blobs = [];
        this.init();
    }

    init() {
        this.bindEvents();
        this.createInitialBlobs();
    }

    bindEvents() {
        document.querySelectorAll('.mood-card').forEach(card => {
            card.addEventListener('click', (e) => this.selectMood(e.currentTarget));
        });
    }

    selectMood(card) {
        const mood = card.dataset.mood;
        const text = card.dataset.text;
        
        // Change background smoothly
        document.body.className = mood;
        
        // Show emotion text
        this.showEmotionText(text);
        
        // Create floating blobs
        this.createMoodBlobs(mood);
        
        // Ripple effect
        this.createRipple(card);
    }

    showEmotionText(text) {
        const emotionText = document.getElementById('emotionText');
        emotionText.textContent = text;
        emotionText.classList.add('show');
        
        setTimeout(() => {
            emotionText.classList.remove('show');
        }, 3000);
    }

    createMoodBlobs(mood) {
        const colors = {
            calm: ['#a8edea', '#fed6e3', '#ffecd2'],
            happy: ['#ffecd2', '#fcb69f', '#ff8a80'],
            romantic: ['#ffeaa7', '#fab1a0', '#fd79a8'],
            focus: ['#ffecd2', '#fcb69f', '#a29bfe'],
            dreamy: ['#e0c3fc', '#8ec5fc', '#d299c2']
        };

        for (let i = 0; i < 5; i++) {
            setTimeout(() => {
                this.createBlob(colors[mood][Math.floor(Math.random() * 3)]);
            }, i * 200);
        }
    }

    createBlob(color) {
        const blob = document.createElement('div');
        blob.className = 'blob floating';
        blob.style.background = color;
        blob.style.width = `${Math.random() * 100 + 50}px`;
        blob.style.height = blob.style.width;
        blob.style.left = `${Math.random() * 100}vw`;
        blob.style.top = `${Math.random() * 100}vh`;
        blob.style.animationDelay = `${Math.random() * 2}s`;
        blob.style.animationDuration = `${4 + Math.random() * 4}s`;
        
        document.body.appendChild(blob);
        this.blobs.push(blob);

        setTimeout(() => {
            if (blob.parentNode) {
                blob.parentNode.removeChild(blob);
                this.blobs = this.blobs.filter(b => b !== blob);
            }
        }, 10000);
    }

    createInitialBlobs() {
        setInterval(() => {
            if (this.blobs.length < 8 && Math.random() > 0.7) {
                this.createBlob(`hsl(${Math.random() * 60 + 300}, 70%, 80%)`);
            }
        }, 3000);
    }

    createRipple(card) {
        const ripple = document.createElement('div');
        ripple.style.cssText = `
            position: absolute; border-radius: 50%; 
            background: rgba(255, 255, 255, 0.6); 
            transform: scale(0); width: 100px; height: 100px;
            left: 50%; top: 50%; margin-left: -50px; margin-top: -50px;
            transition: all 0.6s cubic-bezier(0.25, 0.46, 0.45, 0.94);
        `;
        
        card.appendChild(ripple);
        
        requestAnimationFrame(() => {
            ripple.style.transform = 'scale(2)';
            ripple.style.opacity = '0';
        });
        
        setTimeout(() => ripple.remove(), 600);
    }
}

// Initialize when page loads
window.addEventListener('load', () => {
    new MoodPlayground();
});
