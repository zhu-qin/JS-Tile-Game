import {StaticEntity} from './static_entity.tsx';
import {Animation} from '../../graphics/animation.tsx';
import {Assets} from '../../graphics/assets.tsx';
import {ZombieBomber} from '../creatures/zombie_bomber.tsx';
import {Zombie} from '../creatures/zombie.tsx';

class EnemyPortal extends StaticEntity {

    static numberOfZombies: number = 0;
    static numberOfZombieBombers: number = 3;

    isSolid: boolean = false;
    active: boolean = true;
    spawnCoolDown: number = 150;

    constructor(handler: Handler, x: number, y: number, lastFunction: Function) {
        super(handler,x, y, 96, 96);
        this.lastFunction = lastFunction;
        this.enemyPortalAnimation = new Animation(100, Assets.enemyPortalAnimation);
        this.currentFrame = this.enemyPortalAnimation.getCurrentFrame();
    }

    tick() {
        this.enemyPortalAnimation.tick();
        this.countEnemies();
    }

    countEnemies() {
        if (this.checkCollisionWithOtherEntities(0,0)) {
            return;
        }
        this.spawnCoolDown += 1;
        let bomberCount = 0;
        let zombieCount = 0;

        this.handler.getEntityManager().getEntities().forEach((entity) => {
            if (entity instanceof ZombieBomber) {
                bomberCount += 1;
            }
            if (entity instanceof Zombie) {
                zombieCount += 1
            }
        })

        if (bomberCount < EnemyPortal.numberOfZombieBombers && this.spawnCoolDown >= 150) {
            this.handler.getEntityManager().addEntity(new ZombieBomber(this.handler, this.x, this.y));
            this.spawnCoolDown = 0;
        } else if (zombieCount < EnemyPortal.numberOfZombies && this.spawnCoolDown >= 150) {
            this.handler.getEntityManager().addEntity(new Zombie(this.handler, this.x, this.y));
            this.spawnCoolDown = 0;
        }
    }

    render(context) {
        // context.fillStyle = "red";
        // context.fillRect(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet,
        //                 this.y + this.bounds.y - this.handler.getGameCamera().yOffSet, 
        //                 this.bounds.width, 
        //                 this.bounds.height)


        this.currentFrame = this.enemyPortalAnimation.getCurrentFrame();
        context.drawImage(this.currentFrame, 
            this.x - this.handler.getGameCamera().xOffSet, 
            this.y - this.handler.getGameCamera().yOffSet, 
            this.bounds.width, 
            this.bounds.height); 

    }

}

export {EnemyPortal}