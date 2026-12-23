import {Entity} from "../entity.tsx";
import { Assets } from '../../graphics/assets.tsx';
import { Player } from '../creatures/player.tsx';
import { PlayerFireBall } from '../projectiles/player_fireball.tsx';
import {Zombie} from '../creatures/zombie.tsx';
import {ZombieBomber} from '../creatures/zombie_bomber.tsx';

class ClearPotion extends Entity {

    isSolid: boolean = false;
    countDownTimer: number = 1000;

    constructor(handler: Handler, x: number, y: number) {
        super(handler,x,y, 32,32);
    }


    tick() {
        this.checkCollisionWithPlayer();
        this.countDownTimer --;
        if (this.countDownTimer <= 0 ){
            this.active = false;
        }
    }

    checkCollisionWithPlayer() {
        let player = this.handler.getEntityManager().getPlayer()
        if (this.getCollisionBounds(0,0).intersects(player.getCollisionBounds(0,0))) {
            player.addItem(this);
            this.active = false;
        }
    }

    use() {
        let player = this.handler.getEntityManager().getPlayer();

        let zombies = this.handler.getEntityManager().entities.filter((entity) => {
            return entity instanceof Zombie || entity instanceof ZombieBomber
        })

        zombies.forEach((zombie) => zombie.hurt(25));

        player.removeItem(this);
    }

    render(context) {

        // context.fillStyle = "red";
        // context.fillRect(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet,
        //                 this.y + this.bounds.y - this.handler.getGameCamera().yOffSet, 
        //                 this.bounds.width, 
        //                 this.bounds.height);

       
    context.drawImage(Assets.clearPotion, 
            this.x - this.handler.getGameCamera().xOffSet, 
            this.y - this.handler.getGameCamera().yOffSet, 
            this.width, 
            this.height); 


    }
}

export {ClearPotion}