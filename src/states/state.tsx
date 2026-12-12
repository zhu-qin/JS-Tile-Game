class State {
    static currentState: State = null;
    game: Game;
    handler: Handler;
	
    static getState(): State {
        return State.currentState;
    }

    static setState(state: State) {
        State.currentState = state;
    }

    constructor(handler: Handler) {
        this.handler = handler
    }

    tick() {

    }

    render(context) {

    }
}

export { State }