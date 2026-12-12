import {Handler} from '../handler.tsx';

class Entity {
    static DEFAULT_HEALTH : number = 10;

    handler: Handler;
    x: number;
    y: number;
    width: number;
    height: number;
    bounds: Rectangle;
    health: number;
    active: boolean = true;

    constructor(handler: Handler, x: number, y: number, width: number, height: number) {
        this.handler = handler;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }

    tick() {

    }

    render(context) {

    }
}

export {Entity}