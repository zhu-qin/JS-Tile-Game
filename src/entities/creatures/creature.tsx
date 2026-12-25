import {Entity} from '../entity.tsx';
import {Handler} from '../handler.tsx';
import {Tile} from '../../tiles/tile.tsx';
import {Rectangle} from '../rectangle.tsx';

class Creature extends Entity {

    static DEFAULT_SPEED: number = 3;
    static DEFAULT_HEALTH: number = 15;
    static DEFAULT_CREATURE_WIDTH: number = 32;
    static DEFAULT_CREATURE_HEIGHT: number = 32;

    speed: number;
    xMove: number = 0;
    yMove: number = 0;


    constructor(handler: Handler, x: number, y: number, width: number, height: number) {
        super(handler, x, y, width, height);
        this.speed = Creature.DEFAULT_SPEED;
        this.health = Creature.DEFAULT_HEALTH;
    }

    move(conditionalFunction: () => void) {
		if (!this.checkCollisionWithOtherEntities( this.xMove,0)) {
			this.moveX(conditionalFunction);
		} else if (conditionalFunction) {
            conditionalFunction()
        }
		
		if (!this.checkCollisionWithOtherEntities(0,this.yMove) ) {
			this.moveY(conditionalFunction);
		} else if (conditionalFunction) {
            conditionalFunction()
        }
	}

    moveX(conditionalFunction: () => void) {
        if(this.xMove > 0) { // moving right. check top right corner and bottom right corner
            let tempX = Math.floor((this.x + this.xMove + this.bounds.x + this.bounds.width)/Tile.TILE_WIDTH);
            let topY = Math.floor((this.y + this.bounds.y)/Tile.TILE_HEIGHT)
            let bottomY = Math.floor((this.y + this.bounds.y + this.bounds.height)/Tile.TILE_HEIGHT)
            if (!this.collisionWithTile(tempX, topY) && !this.collisionWithTile(tempX,bottomY)) {
                this.x += this.xMove;
            } else if (conditionalFunction) {
                conditionalFunction()
            }
        }

        if (this.xMove < 0) { //moving left. check top left corner and bottom left corner.
            let tempX = Math.floor((this.x + this.xMove + this.bounds.x)/Tile.TILE_WIDTH)
            let topY = Math.floor((this.y + this.bounds.y)/Tile.TILE_HEIGHT)
            let bottomY = Math.floor((this.y + this.bounds.y + this.bounds.height)/Tile.TILE_HEIGHT)
            if (!this.collisionWithTile(tempX, topY) && !this.collisionWithTile(tempX, bottomY)) {
                this.x += this.xMove;
            } else if (conditionalFunction) {
                conditionalFunction()
            }
        }
    }

    moveY(conditionalFunction: () => void) {
        if (this.yMove > 0) {//moving down. check bottom left and bottom right corner.
            let tempY = Math.floor((this.y + this.yMove + this.bounds.y + this.bounds.height)/Tile.TILE_HEIGHT)
            let leftX = Math.floor((this.x + this.bounds.x)/Tile.TILE_WIDTH);
            let rightX = Math.floor((this.x + this.bounds.x + this.bounds.width)/Tile.TILE_WIDTH);
            if (!this.collisionWithTile(leftX, tempY) && !this.collisionWithTile(rightX, tempY)) {
                this.y += this.yMove;
            } else if (conditionalFunction) {
                conditionalFunction()
            }
        } 

        if (this.yMove < 0) {// moving up. check top left and top right corners.
            let tempY = Math.floor((this.y + this.yMove + this.bounds.y)/Tile.TILE_HEIGHT)
            let leftX = Math.floor((this.x + this.bounds.x)/Tile.TILE_WIDTH);
            let rightX = Math.floor((this.x + this.bounds.x + this.bounds.width)/Tile.TILE_WIDTH);
              if (!this.collisionWithTile(leftX, tempY) && !this.collisionWithTile(rightX, tempY)) {
                this.y += this.yMove;
            } else if (conditionalFunction) {
                conditionalFunction()
            }
        }
    }

    collisionWithTile(x: number, y: number) {
        return this.handler.getWorld().getTile(x,y).isSolid;
    }

    tick() {
    
    }

    render(context) {

    }

    hurt(damage: number) {
        if (this.active === false || this.invulnerability > 0) {
            return;
        }

        if (damage >= this.health) {
            this.health = 0;
            this.active = false;
            this.die();
        } else {
            this.health -= damage;
        }
    }

    die() {

    }


}

export {Creature}