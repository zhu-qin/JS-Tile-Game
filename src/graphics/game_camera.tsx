import {Tile} from '../tiles/tile.tsx';
import {Handler} from '../handler.tsx';

class GameCamera {


    xOffSet: number;
    yOffSet: number;
    handler: Handler;


    constructor(handler: Handler, xOffSet: number, yOffSet: number) {
        this.handler = handler;
        this.xOffSet = xOffSet;
        this.yOffSet = yOffSet;
    }

    centerOnEntity(entity: Entity) {
        this.xOffSet = entity.x - this.handler.getWidth()/2 + entity.width/2;
        this.yOffSet = entity.y - this.handler.getHeight()/2 + entity.height/2;
        this.checkBlankSpaces();
    }

    checkBlankSpaces() {
        if (this.xOffSet < 0) {
            this.xOffSet = 0;
        } else if (this.xOffSet > this.handler.getWorld().worldWidth*Tile.TILE_WIDTH - this.handler.getWidth()) {
            this.xOffSet = this.handler.getWorld().worldWidth*Tile.TILE_WIDTH - this.handler.getWidth();
        }

        if (this.yOffSet < 0) {
            this.yOffSet = 0;
        } else if (this.yOffSet > this.handler.getWorld().worldHeight*Tile.TILE_HEIGHT - this.handler.getHeight() + Handler.UI_HEIGHT) {
            this.yOffSet = this.handler.getWorld().worldHeight*Tile.TILE_HEIGHT- this.handler.getHeight() + Handler.UI_HEIGHT;
        }
    }

    tick() {

    }
}



export {GameCamera}