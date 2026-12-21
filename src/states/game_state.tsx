import { State } from './state.tsx';
import {Player} from "../entities/creatures/player.tsx";
import {World} from "../world/world.tsx";
 
class GameState extends State {

    player: Player;
    
    constructor(handler: Handler) {
        super(handler)
        this.world = new World(handler);
    }

    tick() {    
        this.world.tick();
    }

    render(context) {
        this.world.render(context);
    }
}

export { GameState }