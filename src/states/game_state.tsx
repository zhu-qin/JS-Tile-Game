import { State } from './state.tsx';
import {Player} from "../entities/creatures/player.tsx";
import {World} from "../world/world.tsx";
import {Tree} from '../entities/static_entities/tree.tsx';
 
class GameState extends State {

    player: Player;
    tree: Tree;
    
    constructor(handler: Handler) {
        super(handler)
        this.world = new World(handler);
        this.player = new Player(handler, 0, 0);

        this.world.addPlayer(this.player);
        this.world.createStaticEntities();
        handler.setWorld(this.world);
    }

    tick() {    
        this.world.tick();
    }

    render(context) {
        this.world.render(context);
    }
}

export { GameState }