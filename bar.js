import DynamicWidget from './dynamicwidget.js';

export default class Bar extends DynamicWidget {
    constructor(ctx, x = 0, y = 0, width = 100, height = 20) {
        super(x, y, width, height);

        this.currentPosY = y;
        this.ctx = ctx;

        document.addEventListener('keydown', (event) => {
            const step = 20;
            if (event.key === 'ArrowUp') {
                this.currentPosY = Math.max(0, this.y - step);
            } else if (event.key === 'ArrowDown') {
                this.currentPosY = Math.min(this.ctx.canvas.height - this.height, this.y + step);
            }
        });
    }

    update() {
        // Bar position is updated via keyboard events
        this.y = this.currentPosY;
    }

    render() {
        // Draw background
        this.ctx.fillStyle = 'gray';
        this.ctx.fillRect(this.x, this.y, this.width, this.height);

        // Draw filled portion
        const filledWidth = (this.currentValue / this.maxValue) * this.width;
        this.ctx.fillStyle = 'green';
        this.ctx.fillRect(this.x, this.y, filledWidth, this.height);

        // Draw border
        this.ctx.strokeStyle = 'black';
        this.ctx.strokeRect(this.x, this.y, this.width, this.height);
    }
}