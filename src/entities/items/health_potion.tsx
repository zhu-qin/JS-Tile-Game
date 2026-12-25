import {Entity} from "../entity.tsx";
import { Assets } from '../../graphics/assets.tsx';
import {Player} from '../creatures/player.tsx';


class HealthPotion extends Entity {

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
        let player = this.handler.getEntityManager().getPlayer()
        player.heal(Math.floor(Player.maxHealth/4));
        player.removeItem(this);
    }

    render(context) {

        // context.fillStyle = "red";
        // context.fillRect(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet,
        //                 this.y + this.bounds.y - this.handler.getGameCamera().yOffSet, 
        //                 this.bounds.width, 
        //                 this.bounds.height);

       
    context.drawImage(Assets.healthPotion, 
            this.x - this.handler.getGameCamera().xOffSet, 
            this.y - this.handler.getGameCamera().yOffSet, 
            this.width, 
            this.height); 


    }
}

export {HealthPotion}