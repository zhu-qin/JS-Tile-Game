import {WorldOne} from './world_one.tsx';
import {Tile} from '../tiles/tile.tsx';

class World {
    handler: Handler;
    grid: number[][];
    currentWorld: Object;
    gameWidth: number;
    gameHeight: number;
    spawnX: number;
    spawnY: number;
    worldString: string;

    constructor(handler: Handler) {
        this.handler = handler
        this.loadWorld(WorldOne);
    }

    loadWorld(world) {
        this.gameWidth = world.gameWidth;
        this.gameHeight = world.gameHeight;
        this.spawnX = world.spawnX;
        this.spawnY = world.spawnY;
        this.worldString = world.worldString;

        this.grid = Array.from({ length: this.gameWidth }, () =>
            Array.from({ length: this.gameHeight }, () => 0)
        );

        let stringWithNoSpaces = this.worldString.replace(/\s+/g, "");

        for (let y = 0; y < this.gameHeight; y ++) {
            for (let x = 0; x < this.gameWidth; x++) {
                this.grid[x][y] = parseInt(stringWithNoSpaces[x + y*this.gameHeight])
            }
        }
    }

    getTile(x, y) {
        return Tile.tiles[this.grid[x][y]]
    }   

    tick() {

    }

    render(context) {
          for (let y = 0; y < this.gameHeight; y ++) {
            for (let x = 0; x < this.gameWidth; x++) {
                let tileToRender = this.getTile(x,y)
           
                tileToRender.render(context, 
                    x*Tile.TILE_WIDTH - this.handler.getGameCamera().xOffSet, 
                    y*Tile.TILE_HEIGHT - this.handler.getGameCamera().yOffSet);
            }
        }
    }
}

export {World}