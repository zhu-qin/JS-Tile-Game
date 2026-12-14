class Handler {

    game: Game;
    keyManager: KeyManager;

    constructor(game: Game) {
        this.game = game;
    }

    getGame() :Game {
        return this.game;
    }

    getContext(): Context {
        return this.game.context;
    }

    getKeyManager(): KeyManager {
        return this.game.keyManager;
    } 

    setWorld(world: World) {
        this.world = world;
    }

    getWorld() {
        return this.world;
    }

    getWidth() {
        return this.game.width;
    }

    getHeight() {
        return this.game.height;
    }

    getGameCamera() {
        return this.game.gameCamera;
    }

    getEntityManager() {
        return this.world.entityManager;
    }

}

export {Handler}