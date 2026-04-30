const canvas = document.getElementById('starfield');
const ctx = canvas.getContext('2d');
 
let stars = [];
const starCount = 2500;
 
function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
 
class Star {
    constructor() {
        this.reset();
    }
 
    reset() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2; // Slightly larger for visibility
        this.speedX = (Math.random() - 0.5) * 0.3;
        this.speedY = (Math.random() - 0.5) * 0.3;
        this.opacity = Math.random();
        this.fadeSpeed = Math.random() * 0.01 + 0.002;
        this.fadingIn = Math.random() > 0.5;
    }
 
    update() {
        this.x += this.speedX;
        this.y += this.speedY;
 
        if (this.x < 0 || this.x > canvas.width || this.y < 0 || this.y > canvas.height) {
            this.reset();
        }
 
        if (this.fadingIn) {
            this.opacity += this.fadeSpeed;
            if (this.opacity >= 1) this.fadingIn = false;
        } else {
            this.opacity -= this.fadeSpeed;
            if (this.opacity <= 0.1) this.fadingIn = true;
        }
    }
 
    draw() {
        ctx.fillStyle = `rgba(255, 255, 255, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
    }
}
 
function animate() {
    ctx.fillStyle = '#000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
 
    stars.forEach(star => {
        star.update();
        star.draw();
    });
 
    requestAnimationFrame(animate);
}
 
// This listener is the most important part
window.addEventListener('load', () => {
    resize();
    for (let i = 0; i < starCount; i++) {
        stars.push(new Star());
    }
    console.log("Stars initialized:", stars.length);
    animate();
});
 
window.addEventListener('resize', resize);