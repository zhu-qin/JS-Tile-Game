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
        handler.setWorld(this.world);
        this.player = new Player(handler, this.world.spawnX, this.world.spawnY);
        this.tree = new Tree(handler, 250, 250);
    }

    tick() {    
        this.world.tick();
        this.tree.tick()
        this.player.tick();
    }

    render(context) {
        this.world.render(context);
        this.tree.render(context);
        this.player.render(context);
    }
}

export { GameState }