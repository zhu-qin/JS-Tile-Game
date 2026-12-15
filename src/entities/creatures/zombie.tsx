import {Creature} from './creature.tsx';

class Zombie extends Creature { 
    constructor(handler: Handler, x: number, y: number, width: number, height: number ) {
        super(handler, x, y, Creature.DEFAULT_CREATURE_WIDTH, Creature.DEFAULT_CREATURE_HEIGHT);
        
    }

    calculateDistanceFromPlayer() {
        let dx = this.handler.getEntityManager().getPlayer().x - this.x;
        let dy = this.handler.getEntityManager().getPlayer().y - this.y;

        let distance = Math.hypot(dx,dy);

        if (distance > 0) {
            this.xMove = (dx/distance)*2;
            this.yMove = (dy/distance)*2;
        }



        // let ratio = Math.abs(dx/dy);

        // if (dx  < 0) {
        //     this.xMove = -1;
        // } 
        // if (dx > 0) {
        //     this.xMove = 1;
        // }
        // if (dy < 0) {
        //     this.yMove = -1;
        // }
        //  if (dy > 0) {
        //     this.yMove = 1;
        // }

    }




    tick() {
        this.calculateDistanceFromPlayer();
        this.move()
    }

    render(context) {
        context.fillStyle = "red";
        context.fillRect(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet,
                        this.y + this.bounds.y - this.handler.getGameCamera().yOffSet, 
                        this.bounds.width, 
                        this.bounds.height);

                        context.fillStyle = "blue";
        context.fillRect(this.x   - this.handler.getGameCamera().xOffSet,
                        this.y  - this.handler.getGameCamera().yOffSet, 
                        4, 
                        4);
    }
}

export { Zombie }