import {Handler} from '../handler.tsx';
import {Rectangle} from './rectangle.tsx';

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
        this.bounds = new Rectangle(0, 0, width, height);
    }

    getCollisionBounds(xPositionChange, yPositionChange) {
        return new Rectangle(this.x + this.bounds.x + xPositionChange, this.y +this.bounds.y + yPositionChange, this.bounds.width, this.bounds.height);
    }

    checkCollisionWithOtherEntity(entity: Entity, xPositionChange, yPositionChange) {
        return this.getCollisionBounds(xPositionChange, yPositionChange).intersects(entity.getCollisionBounds(0, 0));
    }
    

    tick() {

    }

    render(context) {

    }
}

export {Entity}