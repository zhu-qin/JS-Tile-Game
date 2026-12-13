import { State } from './state.tsx';
import {Player} from "../entities/creatures/player.tsx";
import {World} from "../world/world.tsx";

class GameState extends State {

    player: Player;
    
    constructor(handler: Handler) {
        super(handler)
        this.player = new Player(handler, 10, 10);
        this.world = new World(handler);
        handler.setWorld(this.world);
    }

    tick() {    
        this.world.tick();
        this.player.tick();
    }

    render(context) {
        this.world.render(context);
        this.player.render(context);
    }
}

export { GameState }