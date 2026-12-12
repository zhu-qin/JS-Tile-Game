import { State } from './state.tsx';
import {Player} from "../entities/creatures/player.tsx";

class GameState extends State {

    player: Player;

    constructor(handler: Handler) {
        super(handler)
        this.player = new Player(handler, 10, 10);
    }

    tick() {    
        this.player.tick();
    }

    render(context) {
        this.player.render(context);
    }
}

export { GameState }