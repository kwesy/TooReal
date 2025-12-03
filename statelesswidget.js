import BaseWidget from "./basewidget.js";


export default class StatelessWidget extends BaseWidget {
    constructor(x = 0, y = 0, width = 100, height = 100) {
        super(x, y, width, height);
    }

    render(ctx) {
        // Draw a simple rectangle as a placeholder
        ctx.fillStyle = 'lightgray';
        ctx.fillRect(this.x, this.y, this.width, this.height);
        ctx.strokeStyle = 'black';
        ctx.strokeRect(this.x, this.y, this.width, this.height);
    }
}