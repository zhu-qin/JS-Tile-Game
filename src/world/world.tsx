import {WorldOne} from './world_one.tsx';

class World {
    handler: Handler
    grid: number[][]
    currentWorld: Object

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

        console.log(this.grid);




    }
}

export {World}