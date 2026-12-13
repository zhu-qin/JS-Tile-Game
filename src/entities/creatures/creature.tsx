import {Entity} from '../entity.tsx';
import {Handler} from '../handler.tsx';

class Creature extends Entity {

    static DEFAULT_SPEED: number = 3;
    static DEFAULT_CREATURE_WIDTH: number = 32;
    static DEFAULT_CREATURE_HEIGHT: number = 32;

    speed: number;
    xMove: number = 0;
    yMove: number = 0;


    constructor(handler: Handler, x: number, y: number, width: number, height: number) {
        super(handler, x, y, width, height);
        this.speed = Creature.DEFAULT_SPEED;
    }

    move() {
        this.moveX();
        this.moveY();
    }

    moveX() {
        this.x += this.xMove;
    }

    moveY() {
        this.y += this.yMove;
    }

    tick() {
    
    }

    render(context) {

    }


}

export {Creature}