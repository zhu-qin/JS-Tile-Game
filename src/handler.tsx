class Handler {

    game: Game;
    constructor(game: Game) {
        this.game = game;
    }

    getGame() :Game {
        return this.game;
    }

    getContext(): Context {
        return this.game.context;
    }

}

export {Handler}