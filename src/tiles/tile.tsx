import {Assets} from '../graphics/assets.tsx';

class Tile {

    static tiles: Tile[] = [];
    static grass: Tile;
    static rock: Tile;
    static dirt: Tile;

    static TILE_WIDTH: number = 48;
    static TILE_HEIGHT: number = 48;

    texture: Image;
    id: number;
    isSolid: boolean;

    static init() {
        Tile.grass = new Tile(Assets.grass, 0, false);
        Tile.rock = new Tile(Assets.rock, 1, true);
        Tile.dirt = new Tile(Assets.dirt, 2, false);
    }

    constructor(texture: Image, id: int, isSolid: boolean) {
        this.texture = texture;
        this.id = id;
        this.isSolid = isSolid;

        Tile.tiles[this.id] = this;
    }

    tick() {

    }

    render(context: Context, x: number, y: number) {
        if (this.isSolid) {
           context.drawImage(this.texture, x, y, Tile.TILE_WIDTH, Tile.TILE_HEIGHT); 
        }
     


        context.strokeStyle = 'red'; 
        context.lineWidth = 1;
        
        for (let i = 0; i < 6; i ++) {
            for (let j = 0; j < 6; j ++) {
                // context.strokeRect(x + i*8, y + j*8, Tile.TILE_WIDTH/6, Tile.TILE_HEIGHT/6);
            }
        }


        if (this.isSolid) {
            for (let i = -3; i < 9; i ++) {
                for (let j = -3; j < 9; j ++) {
                    context.strokeStyle = 'blue'; 
                    context.strokeRect(x + i*8, y + j*8, Tile.TILE_WIDTH/6, Tile.TILE_HEIGHT/6);
                }
            }
        }
        // context.strokeRect(x, y, Tile.TILE_WIDTH, Tile.TILE_HEIGHT);
    }

}

export {Tile}