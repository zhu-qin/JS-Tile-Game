import {Handler} from '../handler.tsx'

class KeyManager {
    keys: Record<string, boolean> = {};
    direction: Record<string, boolean> = {};
    isFiring: boolean;
    handler: Handler;

    constructor(handler: Handler) {
        this.handler = handler;
        this.init();
    }

    init() {
        window.addEventListener('keydown', (event) => {
            if (event.key === " ") {
                event.preventDefault();
            }
            this.keys[event.key] = true;
            
        });

        window.addEventListener('keyup', (event) => {
            if (event.key === " ") {
                event.preventDefault();
            }
            this.keys[event.key] = false;
        });
    }


    tick() {
        this.isFiring = this.keys[" "];

        this.direction["up"] = this.keys["w"];
        this.direction["down"] = this.keys["s"];
        this.direction["left"] = this.keys["a"];
        this.direction["right"] = this.keys["d"];
    }

    getDirection() {
        return this.direction;
    }

    render(context) {

    }
}

export {KeyManager}