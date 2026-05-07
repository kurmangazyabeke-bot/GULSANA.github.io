const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');

let particlesArray;

// Get window size
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Theme colors from CSS
const colors = [
    'rgba(33, 150, 243, 0.3)', // Blue
    'rgba(0, 188, 212, 0.3)',  // Turquoise
    'rgba(156, 39, 176, 0.3)', // Purple
    'rgba(129, 199, 132, 0.3)' // Green
];

// Handle resize
window.addEventListener('resize', function() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    init();
});

// Particle Constructor
class Particle {
    constructor(x, y, directionX, directionY, size, color) {
        this.x = x;
        this.y = y;
        this.directionX = directionX;
        this.directionY = directionY;
        this.size = size;
        this.color = color;
    }

    // Draw particle
    draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2, false);
        ctx.fillStyle = this.color;
        
        // Add glow effect
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        
        ctx.fill();
        
        // Reset shadow for performance on other draws if any
        ctx.shadowBlur = 0;
    }

    // Update position
    update() {
        // Reverse direction if hitting edge
        if (this.x > canvas.width || this.x < 0) {
            this.directionX = -this.directionX;
        }
        if (this.y > canvas.height || this.y < 0) {
            this.directionY = -this.directionY;
        }

        // Move particle
        this.x += this.directionX;
        this.y += this.directionY;

        // Draw particle
        this.draw();
    }
}

// Initialize particle array
function init() {
    particlesArray = [];
    const numberOfParticles = (canvas.height * canvas.width) / 15000; // Adjust density here

    for (let i = 0; i < numberOfParticles; i++) {
        const size = (Math.random() * 5) + 2;
        const x = (Math.random() * ((innerWidth - size * 2) - (size * 2)) + size * 2);
        const y = (Math.random() * ((innerHeight - size * 2) - (size * 2)) + size * 2);
        const directionX = (Math.random() * 0.5) - 0.25;
        const directionY = (Math.random() * 0.5) - 0.25;
        
        // Pick random color
        const color = colors[Math.floor(Math.random() * colors.length)];

        particlesArray.push(new Particle(x, y, directionX, directionY, size, color));
    }
}

// Animation loop
function animate() {
    requestAnimationFrame(animate);
    ctx.clearRect(0, 0, innerWidth, innerHeight);

    for (let i = 0; i < particlesArray.length; i++) {
        particlesArray[i].update();
    }
}

// Start
init();
animate();
