import {Tile} from '../tiles/tile.tsx';
import {StaticEntity} from '../entities/static_entities/static_entity.tsx';

class CollisionBox {

    collisionGrid: number[][];
    collisionGridWidth: number;
    collisionWidthHeight: number;

    constructor(handler: Handler) {
        this.handler = handler;
        this.createGrid();
        this.findPaddingBoxes();
        // this.getPaddingForStaticEntities();
    }

    createGrid() {
     
        this.collisionGridWidth = this.handler.getWorld().gameWidth*6;
        this.collisionGridHeight = this.handler.getWorld().gameHeight*6;


        this.collisionGrid = Array.from({ length: this.collisionGridWidth }, () =>
            Array.from({ length: this.collisionGridHeight }, () => 0)
        );

        let worldGrid = this.handler.getWorld().grid

        for (let y = 0; y < this.handler.getWorld().gameHeight; y ++) {
           for (let x = 0; x < this.handler.getWorld().gameWidth; x++) {
                let tileValue = worldGrid[x][y];
                this.fillGridWithTileValue(x,y,tileValue);
            }
        }
    }

    fillGridWithTileValue(x, y, tileValue) {    
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 6; j++) {
                this.collisionGrid[i + x*6][j + y*6] = tileValue;
            }
        }
    } 

    findPaddingBoxes() {
           for (let y = 0; y < this.collisionGridHeight; y ++) {
            for (let x = 0; x < this.collisionGridWidth; x ++) {
                    if (this.collisionGrid[x][y] === 1) {
                        this.addPaddingBoxes(x,y);
                    }
                    
            }
        }
    }

    addPaddingBoxes(x, y) {

        for(let i = -2; i < 3; i ++) {
            for (let j = -2; j < 3; j ++) {
                let bounds = x + i >= 0 && j + y >= 0 &&
                     x+i < this.collisionGridWidth && j + y < this.collisionGridHeight

                if (bounds) {
                    if(this.collisionGrid[x+i][y+j] === 0) {
                       this.collisionGrid[x+i][y+j] = 2; 
                    }
                }
            }

        }

    }

    getPaddingForStaticEntities() {
        let entities = this.handler.getEntityManager().entities;
        entities.forEach((entity) => {
            if (entity instanceof StaticEntity) {
                this.getPaddingForStaticEntity(entity)
            }
        })
    }

    getPaddingForStaticEntity(entity) {
     
        let xStart = Math.floor((entity.x + entity.bounds.x - 16)/(Tile.TILE_WIDTH/6));
        let xEnd = Math.ceil((entity.x + entity.bounds.x + entity.bounds.width + 16)/(Tile.TILE_WIDTH/6));

        let yStart = Math.floor((entity.y + entity.bounds.y - 16 )/(Tile.TILE_HEIGHT/6));
        let yEnd = Math.ceil((entity.y + entity.bounds.y + entity.bounds.height + 16)/(Tile.TILE_HEIGHT/6));
        
        // console.log(`${xStart}: ${xEnd} : ${yStart} : ${yEnd}`)
        for(let x = xStart; x<xEnd; x++) {
            for (let y = yStart; y < yEnd; y++) {

                if (this.collisionGrid[x][y] === 0) {
                
                   this.collisionGrid[x][y] = 2; 
                }
            }
        }




    }


    tick() {
        this.getPaddingForStaticEntities()
    }

    render(context) {

        for (let y = 0; y < this.collisionGridHeight; y ++) {
            for (let x = 0; x < this.collisionGridWidth; x ++) {
                    if (this.collisionGrid[x][y] === 1) {
                        context.strokeStyle = 'red'; 
                        context.strokeRect(x*8 - this.handler.getGameCamera().xOffSet, y*8 - this.handler.getGameCamera().yOffSet , Tile.TILE_WIDTH/6, Tile.TILE_HEIGHT/6);
                    }
                    if (this.collisionGrid[x][y] === 2) {
                        context.strokeStyle = 'blue'; 
                        context.strokeRect(x*8 - this.handler.getGameCamera().xOffSet,  y*8 - this.handler.getGameCamera().yOffSet, Tile.TILE_WIDTH/6, Tile.TILE_HEIGHT/6);
                    }
                    
            }
        }
        
    }
}

export { CollisionBox }

