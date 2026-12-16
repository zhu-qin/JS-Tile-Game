import {StaticEntity} from './static_entity.tsx';
import {Assets} from "../../graphics/assets.tsx";

class Tree extends StaticEntity {
    constructor(handler: Handler, x: number, y: number) {
        super(handler, x, y, 50, 100);
        this.width = 50;
        this.height = 100;
        this.bounds.x = 10;
        this.bounds.y = 70;
        this.bounds.width = 50 - this.bounds.x*2;
        this.bounds.height = 20;
    }


    tick() {
        
    }

    render(context) {
        context.drawImage(Assets.tree, this.x - this.handler.getGameCamera().xOffSet,
                                        this.y  - this.handler.getGameCamera().yOffSet,
                                        this.width,
                                        this.height
                                        );


        // context.fillStyle = "red";
        // context.fillRect(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet,
        //                 this.y + this.bounds.y - this.handler.getGameCamera().yOffSet, 
        //                 this.bounds.width, 
        //                 this.bounds.height);
    }
}


export {Tree}