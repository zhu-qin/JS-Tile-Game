import {Entity} from '../entity.tsx';
import {Handler} from '../handler.tsx';

class Creature extends Entity {

    static DEFAULT_SPEED: number = 3;
    static DEFAULT_CREATURE_WIDTH: number = 64;
    static DEFAULT_CREATURE_HEIGHT: number = 64;

    speed: number;
    xMove: number;
    yMove: number;


    constructor(handler: Handler, x: number, y: number, width: number, height: number) {
        super(handler, x, y, width, height);
        this.speed = Creature.DEFAULT_SPEED;
    }

    move() {
        this.moveX();
        this.moveY();
    }

    moveX() {
        this.xMove = Creature.DEFAULT_SPEED;
        this.x += this.xMove;
    }

    moveY() {
        this.yMove = Creature.DEFAULT_SPEED;
        this.y += this.yMove;
    }

    tick() {
    
    }

    render(context) {

    }


}

export {Creature}