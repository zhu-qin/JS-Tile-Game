class Handler {


    static GAME_HEIGHT: number = 800;
    static GAME_WIDTH: number = 800;
    static UI_HEIGHT: number = 70;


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

    getCanvas(): HTMLCanvasElement {
        return this.game.canvas;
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

    getCollisionBox() {
        return this.world.collisionBox;
    }

    getMouseManager() {
        return this.game.mouseManager;
    }

}

export {Handler}