import {Entity} from '../entity.tsx';

class StaticEntity extends Entity {
    constructor(handler: Handler, x: number, y: number, width: number, height: number) {
        super(handler, x, y, width, height);
    }

    tick() {

    }

    render(context) {

    }
}

export { StaticEntity }