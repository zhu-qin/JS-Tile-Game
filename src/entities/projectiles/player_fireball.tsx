import {Creature} from '../creatures/creature.tsx';


class PlayerFireBall extends Creature {

    static width: number = 8;
    static height: number = 8;
    static projectileDirection: Record<string, Object> = {
        "DR": {x: 1, y:1},
        "DL": {x: -1, y: 1},
        "UR": {x: 1, y: -1},
        "UL": {x: -1, y: -1},
        "R": {x: 1, y: 0},
        "L": {x: -1, y:0},
        "U": {x: 0, y: -1},
        "D": {x: 0, y: 1} 
    }

    direction: string;

    constructor(handler: Handler, x: number, y:number, width: number, height: number) {
        super(handler, x, y, PlayerFireBall.width, PlayerFireBall.height)
        this.speed = 8;
    }

    setDirection(direction: string) {
        this.direction = direction;
        this.setXMoveAndYMove();
    }

    setXMoveAndYMove() {
        this.xMove = PlayerFireBall.projectileDirection[this.direction].x*this.speed;
        this.yMove = PlayerFireBall.projectileDirection[this.direction].y*this.speed;
    }

    tick() {
        this.move(() => {
            this.handler.getEntityManager().removeProjectile(this);
        });
    }

    render(context) {
        context.fillStyle = "red";
        context.fillRect(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet,
                        this.y + this.bounds.y - this.handler.getGameCamera().yOffSet, 
                        this.bounds.width, 
                        this.bounds.height)
    }
}

export {PlayerFireBall}