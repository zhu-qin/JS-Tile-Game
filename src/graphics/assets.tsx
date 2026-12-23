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

    enemyWidth: 165,
    enemyHeight: 240,

    enemyUp: [],
    enemyDown: [],
    enemyLeft:[],
    enemyRight: [],
    enemyUpRight:[],
    enemyUpLeft:[],
    enemyDownRight: [],
    enemyDownLeft: [],

    grass: null,
    rock: null,
    dirt: null,
    tree: null,
    enemyFire: [],
    spinningRock: [],
    deathAnimation: [],
    enemyPortalAnimation: [],
    healthPotion: null,
    
    init: function() {
        this.createAnimationsForPlayer();
        this.createAnimationsForEnemy();
        this.createFireAnimation();
        this.createSpinningRockAnimation();
        this.createDeathAnimation();
        this.createEnemyPortal();

        Assets.createTiles();
        Assets.tree = Assets.crop(Images.tree, 0, 0, 265, 525);
        Assets.healthPotion = Assets.crop(Images.potions, 352,224, 32,32);
        Assets.powerPotion = Assets.crop(Images.potions, 160,224, 32,32);
        Assets.clearPotion = Assets.crop(Images.potions, 352,192, 32,32);
        Tile.init();
    },

    createAnimationsForPlayer() {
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
         Assets.player = Assets.crop(Images.player,0, 0, 165, 240);

    },

    createAnimationsForEnemy() {
            for(let i = 0; i < 7; i++) {
            Assets.enemyUp[i] = Assets.crop(Images.enemy, i*Assets.enemyWidth, 4*Assets.enemyHeight, Assets.enemyWidth, Assets.enemyHeight);
            Assets.enemyDown[i] = Assets.crop(Images.enemy,i*Assets.enemyWidth, 0*Assets.enemyHeight, Assets.enemyWidth, Assets.enemyHeight);
            Assets.enemyLeft[i] = Assets.crop(Images.enemy, i*Assets.enemyWidth, 2*Assets.enemyHeight, Assets.enemyWidth, Assets.enemyHeight);
            Assets.enemyRight[i] = Assets.crop(Images.enemy, i*Assets.enemyWidth, 6*Assets.enemyHeight, Assets.enemyWidth, Assets.enemyHeight);
            Assets.enemyUpRight[i] = Assets.crop(Images.enemy, i*Assets.enemyWidth, 5*Assets.enemyHeight, Assets.enemyWidth, Assets.enemyHeight);
            Assets.enemyUpLeft[i] = Assets.crop(Images.enemy, i*Assets.enemyWidth, 3*Assets.enemyHeight, Assets.enemyWidth, Assets.enemyHeight);
            Assets.enemyDownRight[i] = Assets.crop(Images.enemy, i*Assets.enemyWidth, 7*Assets.enemyHeight, Assets.enemyWidth, Assets.enemyHeight);
            Assets.enemyDownLeft[i] = Assets.crop(Images.enemy, i*Assets.enemyWidth, 1*Assets.enemyHeight, Assets.enemyWidth, Assets.enemyHeight);
        }
         Assets.enemy = Assets.crop(Images.enemy,0, 0, 165, 240);

    },

    createFireAnimation() {
        for (let y = 7; y < 8 ; y ++) {
            for (let x = 0; x < 5; x ++) {
                Assets.enemyFire[x + (y-7)*5] = Assets.crop(Images.explosion, x*128, y*128, 128 , 128);
            }
        }

         for (let i = 0; i < 5; i++) {
            Assets.enemyFire[i+5] = Assets.enemyFire[4-i];
         }

    },

    createSpinningRockAnimation() {
        for (let y = 0; y < 8; y ++) {
            for (let x = 0 ; x < 8; x ++) {
                Assets.spinningRock[x +(y - 0)*8] = Assets.crop(Images.spinning_rock, x*256, y*256, 256, 256);
            }
        }
    },

    createDeathAnimation() {
        for (let y = 1; y < 4; y++) {
            for (let x = 0; x < 4; x++) {
                Assets.deathAnimation[x + (y-1)*4] = Assets.crop(Images.death_animation, x*512, y*512, 512, 512)
            }
        }
    },

    createEnemyPortal() {
        for (let y = 4; y < 5 ; y ++) {
            for (let x = 0; x < 5; x ++) {
                Assets.enemyPortalAnimation[x + (y-4)*5] = Assets.crop(Images.explosion, x*128, y*128, 128 , 128);
            }
        }

         for (let i = 0; i < 5; i++) {
            Assets.enemyPortalAnimation[i+5] = Assets.enemyPortalAnimation[4-i];
         }
    },


   crop: function(
                    image: CanvasImageSource,
                    x: number,
                    y: number,
                    width: number,
                    height: number
                    ): HTMLCanvasElement {
                    const canvas = document.createElement('canvas');
                    canvas.width = width;
                    canvas.height = height;

                    const ctx = canvas.getContext('2d')!;
                    ctx.drawImage(image, x, y, width, height, 0, 0, width, height);

                    return canvas;
    },

    createTiles: function() {
        // Assets.grass = Assets.crop(Images.grass_tiles, 142, 142, 75, 75);
        Assets.grass = Assets.crop(Images.green_grass, 8, 8, 48, 48);

        Assets.rock = Assets.crop(Images.rock_tile, 160, 193, 936, 877);

        // Assets.rock = Assets.crop(Images.stones, 15, 521, 107, 90);
        // Assets.dirt = Assets.crop(Images.tiles, 16, 96, 16, 16);
   
    }
}

export { Assets }