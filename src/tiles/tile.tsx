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
     
           context.drawImage(this.texture, x, y, Tile.TILE_WIDTH, Tile.TILE_HEIGHT); 
    }

}

export {Tile}