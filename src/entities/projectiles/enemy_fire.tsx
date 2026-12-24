import {Entity} from "../entity.tsx";
import { Assets } from '../../graphics/assets.tsx';
import { Animation } from '../../graphics/animation.tsx';


class EnemyFire extends Entity {
    static levelDamage: number = 4;
  
    isSolid: boolean = false;
    attackTimer: number = 20;
    countDownTimer: number = 1000;
    damage: number = EnemyFire.levelDamage;

    constructor(handler: Handler, x: number, y: number) {
        super(handler,x,y, 32,32) 
        this.fireAnimation = new Animation(50, Assets.enemyFire);
        this.currentFrame = this.fireAnimation.getCurrentFrame();
    }


    tick() {
        this.fireAnimation.tick();
        this.checkAttacks();
        this.countDownTimer --;
        if (this.countDownTimer <= 0 ){
            this.active = false;
        }
    }

    checkAttacks() {
        this.attackTimer += 1
        let player = this.handler.getEntityManager().getPlayer()
        if (this.getCollisionBounds(0,0).intersects(player.getCollisionBounds(0,0)) && this.attackTimer >= 20) {
            player.hurt(this.damage);
            this.attackTimer = 0;
        }
    }

    render(context) {
        this.currentFrame = this.fireAnimation.getCurrentFrame();
        // context.fillStyle = "red";
        // context.fillRect(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet,
        //                 this.y + this.bounds.y - this.handler.getGameCamera().yOffSet, 
        //                 this.bounds.width, 
        //                 this.bounds.height);

       
    context.drawImage(this.currentFrame, 
            this.x - 10 - this.handler.getGameCamera().xOffSet, 
            this.y - 10 - this.handler.getGameCamera().yOffSet, 
            54, 
            54); 


    }
}

export {EnemyFire}