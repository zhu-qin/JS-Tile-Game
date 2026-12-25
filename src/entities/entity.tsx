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

   checkCollisionWithOtherEntities(xPositionChange: number, yPositionChange: number): boolean {
            const entities = this.handler.getEntityManager().getEntities();
            const currentBounds = this.getCollisionBounds(0, 0);
            const nextBounds = this.getCollisionBounds(xPositionChange, yPositionChange);

            for (let i = 0; i < entities.length; i++) {
                const other = entities[i];

                if (other === this || !other.isSolid) {
                    continue;
                }

                const otherBounds = other.getCollisionBounds(0, 0);

                // Already overlapping this entity: ignore collision until completely clear
                if (currentBounds.intersects(otherBounds)) {
                    continue;
                }

                // Not overlapping yet: block entering it
                if (nextBounds.intersects(otherBounds)) {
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