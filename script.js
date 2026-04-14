const quotes = [
    "“生命中所有的灿烂，终要用孤独来偿还。”",
    "“我们趋行在人生之途，往日重现，每一个名字都是轮回。”",
    "“一个人最好的朋友就是孤独。”",
    "“他在自己的四周划了一个圆圈，不准任何人进入。”",
    "“生命从来不曾离开过孤独而独立存在。”",
    "“买这种药能消磨时间吗？不，它能消磨你对时间的记忆。”"
];

let currentQuote = 0;

function nextQuote() {
    const display = document.getElementById('quote-display');
    display.style.opacity = 0;
    
    setTimeout(() => {
        currentQuote = (currentQuote + 1) % quotes.length;
        display.innerText = quotes[currentQuote];
        display.style.opacity = 1;
    }, 400);
}

// Butterfly Generator
function createButterflies() {
    const container = document.getElementById('butterflies');
    const colors = ['#d4a373', '#fefae0', '#e9edc9'];
    
    for (let i = 0; i < 15; i++) {
        const butterfly = document.createElement('div');
        butterfly.className = 'butterfly';
        
        // Random style
        const size = Math.random() * 15 + 10;
        butterfly.style.width = `${size}px`;
        butterfly.style.height = `${size}px`;
        butterfly.style.left = `${Math.random() * 100}vw`;
        butterfly.style.top = `${Math.random() * 100}vh`;
        butterfly.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
        butterfly.style.animationDuration = `${Math.random() * 15 + 10}s`;
        butterfly.style.animationDelay = `${Math.random() * 5}s`;
        
        container.appendChild(butterfly);
    }
}

// Scroll Animations
function observeSections() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = 1;
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.glass-card').forEach(card => {
        card.style.opacity = 0;
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.8s ease-out';
        observer.observe(card);
    });
}

// Initialize
window.addEventListener('DOMContentLoaded', () => {
    createButterflies();
    observeSections();
});
