import DynamicWidget from './dynamicwidget.js';


export default class Ball extends DynamicWidget {
    constructor(ctx, x = 0, y = 0, radius = 20) {
        super(x, y, radius * 2, radius * 2);
        this.radius = radius;
        this.vx = 1; // Velocity in x direction
        this.vy = 1; // Velocity in y direction
        this.ctx = ctx;
    }

    update(bar1, bar2) {
        this.x += this.vx;
        this.y += this.vy;

        // Bounce off walls
        if (this.x + this.radius > canvas.width || this.x - this.radius < 0) {
            this.vx *= -1;
        }
        if (this.y + this.radius > canvas.height || this.y - this.radius < 0) {
            this.vy *= -1;
        }

        // Bounce off bars
        if (this.x - this.radius < bar1.x + bar1.width &&
            this.y > bar1.y &&
            this.y < bar1.y + bar1.height) {
            this.vx *= -1;
            this.x = bar1.x + bar1.width + this.radius; // Prevent sticking
        }

        if (this.x + this.radius > bar2.x &&
            this.y > bar2.y &&
            this.y < bar2.y + bar2.height) {
            this.vx *= -1;
            this.x = bar2.x - this.radius; // Prevent sticking
        }
    }

    render() {
        this.ctx.beginPath();
        this.ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        this.ctx.fillStyle = 'blue';
        this.ctx.fill();
        this.ctx.strokeStyle = 'black';
        this.ctx.stroke();
        this.ctx.closePath();
    }
}