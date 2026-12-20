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
    isSolid: boolean = true;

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

    checkCollisionWithOtherEntities(xPositionChange, yPositionChange) {
        let entities = this.handler.getEntityManager().getEntities();
        for (let i = 0; i < entities.length; i++) {
            if (entities[i] === this) {
                continue;
            }

            if(entities[i].isSolid === false) {
                continue;
            }

            if (this.getCollisionBounds(xPositionChange, yPositionChange).intersects(entities[i].getCollisionBounds(0, 0))) {
                return true;
            }
        }
        return false;
    }
    

    tick() {

    }

    render(context) {

    }

    hurt() {

    }
}

export {Entity}