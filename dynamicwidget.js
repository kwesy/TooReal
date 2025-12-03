import BaseWidget from "./basewidget.js";


export default class DynamicWidget extends BaseWidget {
    constructor(x = 0, y = 0, width = 100, height = 100) {
        super(x, y, width, height);
        this.vx = 5; // Velocity in x direction
        this.vy = 5; // Velocity in y direction
    }

    update() {
    }

    render(ctx) {
    }
}