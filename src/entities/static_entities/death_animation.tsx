import {StaticEntity} from './static_entity.tsx';
import {Animation} from '../../graphics/animation.tsx';
import {Assets} from '../../graphics/assets.tsx';

class DeathAnimation extends StaticEntity {
    isSolid: boolean = false;
    active: boolean = true;

    constructor(handler: Handler, x: number, y: number) {
        super(handler,x, y, 32, 32)
        this.deathAnimation = new Animation(25, Assets.deathAnimation);
        this.currentFrame = this.deathAnimation.getCurrentFrame()
    }

    tick() {
        this.deathAnimation.tick()
        if((this.deathAnimation.index  + 1 ) === this.deathAnimation.animationFrames.length) {
            this.active = false
        }
    }

    render(context) {
        this.currentFrame = this.deathAnimation.getCurrentFrame();
        context.drawImage(this.currentFrame, 
            this.x - 10 - this.handler.getGameCamera().xOffSet, 
            this.y - 10 - this.handler.getGameCamera().yOffSet, 
            54, 
            54); 
    }

}

export {DeathAnimation}