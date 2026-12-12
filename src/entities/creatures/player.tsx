import {Creature} from './creature.tsx';
import { Assets } from '../../graphics/assets.tsx';
 
class Player extends Creature {

    handler: Handler;

    constructor(handler, x, y ) {
        super(handler, x, y, Creature.DEFAULT_CREATURE_WIDTH, Creature.DEFAULT_CREATURE_HEIGHT);
        this.width = 44;
    }

    tick() {
        // this.move();
    }

    render(context) {
        context.drawImage(Assets.player, this.x, this.y, 60, 60);
    }
}

export {Player}