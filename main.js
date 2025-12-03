import Bar from '/bar.js';
import Ball from '/ball.js';
import DynamicWidget from '/dynamicwidget.js';

const canvas = document.getElementById('canvas');
const ctx = canvas.getContext('2d');

canvas.width = window.innerWidth;
canvas.height = window.innerHeight*0.5;

const Bar1 = new Bar(ctx, 50, 50, 10, 50);
const Bar2 = new Bar(ctx, canvas.width-50, 100, 10, 50);
const ball = new Ball(ctx, 100, 100, 15);

const widgets = [Bar1, Bar2, ball];


function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for(let i = 0; i < widgets.length; i++) {
        if(widgets[i] instanceof DynamicWidget) {
            widgets[i].update(Bar1, Bar2);
        }
    }

    for(const widget of widgets) {
        widget.render();
    }
    requestAnimationFrame(animate);
}

animate();