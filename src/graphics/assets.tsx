import {Images} from './images.tsx';
import {Tile} from '../tiles/tile.tsx';

const Assets = {
    playerWidth: 165,
    playerHeight: 240,

    playerUp: [],
    playerDown: [],
    playerLeft:[],
    playerRight: [],

    playerUpRight:[],
    playerUpLeft:[],
    playerDownRight: [],
    playerDownLeft: [],

    grass: null,
    rock: null,
    dirt: null,

    tree: null,


    init: function() {
        for(let i = 0; i < 7; i++) {
            Assets.playerUp[i] = Assets.crop(Images.player, i*Assets.playerWidth, 4*Assets.playerHeight, Assets.playerWidth, Assets.playerHeight);
            Assets.playerDown[i] = Assets.crop(Images.player,i*Assets.playerWidth, 0*Assets.playerHeight, Assets.playerWidth, Assets.playerHeight);
            Assets.playerLeft[i] = Assets.crop(Images.player, i*Assets.playerWidth, 2*Assets.playerHeight, Assets.playerWidth, Assets.playerHeight);
            Assets.playerRight[i] = Assets.crop(Images.player, i*Assets.playerWidth, 6*Assets.playerHeight, Assets.playerWidth, Assets.playerHeight);
            Assets.playerUpRight[i] = Assets.crop(Images.player, i*Assets.playerWidth, 5*Assets.playerHeight, Assets.playerWidth, Assets.playerHeight);
            Assets.playerUpLeft[i] = Assets.crop(Images.player, i*Assets.playerWidth, 3*Assets.playerHeight, Assets.playerWidth, Assets.playerHeight);
            Assets.playerDownRight[i] = Assets.crop(Images.player, i*Assets.playerWidth, 7*Assets.playerHeight, Assets.playerWidth, Assets.playerHeight);
            Assets.playerDownLeft[i] = Assets.crop(Images.player, i*Assets.playerWidth, 1*Assets.playerHeight, Assets.playerWidth, Assets.playerHeight);
        }
        Assets.createTiles();
       
    
        Assets.player = Assets.crop(Images.player,0, 0, 165, 240);
        Assets.tree = Assets.crop(Images.tree, 0, 0, 265, 525);
      
        Tile.init();
    },

    crop: function(image: Image, x: number, y: number, width: number, height: number): Image {
        
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d')!;
            canvas.width = width;
            canvas.height = height;
        ctx.drawImage(image, x, y, width, height, 0, 0, width, height);

        const croppedImage = new Image();
        croppedImage.src = canvas.toDataURL('image/png');
        return croppedImage;
    },

    createTiles: function() {
        // Assets.grass = Assets.crop(Images.grass_tiles, 142, 142, 75, 75);
		
        Assets.grass = Assets.crop(Images.tiles, 16, 80, 16, 16);
        Assets.rock = Assets.crop(Images.tiles, 176, 128, 16, 16);
        Assets.dirt = Assets.crop(Images.tiles, 16, 96, 16, 16);
   
    }
}

export { Assets }