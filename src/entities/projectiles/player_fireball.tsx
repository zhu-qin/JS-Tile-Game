import {Creature} from '../creatures/creature.tsx';
import {Assets} from '../../graphics/assets.tsx';


class PlayerFireBall extends Creature {

    static width: number = 8;
    static height: number = 8;
    static fireBallDamage: number = 3;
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
        this.speed = 6;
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
        let entities = this.handler.getEntityManager().getEntities();
        let player = this.handler.getEntityManager().getPlayer();


        for(let i = 0; i < entities.length; i ++) {
            if (entities[i] === player) {
                continue;
            }

            if(entities[i].isSolid === false) {
                continue;
            }
            
            if (this.getCollisionBounds(this.xMove,0).intersects(entities[i].getCollisionBounds(0, 0)) ||
                this.getCollisionBounds(0,this.yMove).intersects(entities[i].getCollisionBounds(0, 0))) {
                entities[i].hurt(PlayerFireBall.fireBallDamage);
                this.handler.getEntityManager().removeProjectile(this);
            }
       
        }


        this.moveX(() => {
            this.handler.getEntityManager().removeProjectile(this);
        });
         this.moveY(() => {
            this.handler.getEntityManager().removeProjectile(this);
        });
    }

    render(context) {

        // context.drawImage(Assets.fireball, this.x - this.handler.getGameCamera().xOffSet,
        //                                 this.y  - this.handler.getGameCamera().yOffSet,
        //                                 this.width,
        //                                 this.height
        //                                 );

        context.beginPath();
        context.fillStyle = "#2c10c8fc";
        context.roundRect(Math.floor(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet),
                        Math.floor(this.y + this.bounds.y - this.handler.getGameCamera().yOffSet), 
                        this.bounds.width, 
                        this.bounds.height,
                        15)

        context.fill();
    }
}

export {PlayerFireBall}