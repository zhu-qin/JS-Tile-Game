import {StaticEntity} from './static_entities.tsx';

class Tree extends StaticEntity {
    constructor(handler: Handler, x: number, y: number) {
        super(handler, x, y, 64, 64);
        this.handler.tree = this;
    }


    tick() {

    }

    render(context) {
        context.fillStyle = "red";
        context.fillRect(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet,
                        this.y + this.bounds.y - this.handler.getGameCamera().yOffSet, 
                        this.bounds.width, 
                        this.bounds.height);
    }
}


export {Tree}