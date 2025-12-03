export default class BaseWidget {
    constructor(x = 0, y = 0, width = 100, height = 100) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }

    setPosition(x, y) {
        this.x = x;
        this.y = y;
    }

    setSize(width, height) {
        this.width = width;
        this.height = height;
    }

    getPosition() {
        return { x: this.x, y: this.y };
    }

    getSize() {
        return { width: this.width, height: this.height };
    }

    
    render(ctx) {
    }
}