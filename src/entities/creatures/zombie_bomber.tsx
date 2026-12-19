import {Creature} from './creature.tsx';
import { Assets } from '../../graphics/assets.tsx';
import { Animation } from '../../graphics/animation.tsx';


class ZombieBomber extends Creature { 

    pathToPlayer: number[][];
    animateUp: Animation = null;
    animateDown: Animation = null;
    animateLeft: Animation = null;
    animateRight: Animation = null;

    animateUpRight: Animation = null;
    animateUpLeft: Animation = null;
    animateDownRight: Animation = null;
    animateDownLeft: Animation = null;

    lastFrame: Image = null;
    currentFrame: Image = null;

    attackTimer: number = 20;
    repathTimer: number = 25;

  

    constructor(handler: Handler, x: number, y: number, width: number, height: number ) {
        super(handler, x, y, Creature.DEFAULT_CREATURE_WIDTH, Creature.DEFAULT_CREATURE_HEIGHT);
        this.speed = 1.5;

        // this.width = 32;
        // this.height = 48;

        this.bounds.x = 4;
        this.bounds.y = 4;
        this.bounds.width = this.width - this.bounds.x*2;
        this.bounds.height = 24;


        this.animateUp = new Animation(50, Assets.enemyUp);
        this.animateDown = new Animation(50, Assets.enemyDown);
        this.animateLeft = new Animation(50, Assets.enemyLeft);
        this.animateRight = new Animation(50, Assets.enemyRight);

        this.animateUpRight = new Animation(50, Assets.enemyUpRight);
        this.animateUpLeft = new Animation(50, Assets.enemyUpLeft);
        this.animateDownRight = new Animation(50, Assets.enemyDownRight);
        this.animateDownLeft = new Animation(50, Assets.enemyDownLeft);
    }

    setCurrentFrame() {
        if (this.xMove > 0 && this.yMove > 0) {
            this.currentFrame = this.animateDownRight.getCurrentFrame();
        } else if (this.xMove < 0 && this.yMove > 0) {
            this.currentFrame = this.animateDownLeft.getCurrentFrame();
        } else if (this.xMove > 0 && this.yMove < 0) {
            this.currentFrame = this.animateUpRight.getCurrentFrame();
        } else if (this.xMove < 0 && this.yMove < 0) {
            this.currentFrame = this.animateUpLeft.getCurrentFrame();
        } else if (this.xMove > 0) {
            this.currentFrame = this.animateRight.getCurrentFrame();
        } else if (this.xMove < 0) {
            this.currentFrame = this.animateLeft.getCurrentFrame();
        } else if (this.yMove < 0) {
            this.currentFrame = this.animateUp.getCurrentFrame();
        } else if (this.yMove > 0) {
            this.currentFrame = this.animateDown.getCurrentFrame();
        }
        
        this.lastFrame = this.currentFrame;

        if (this.yMove == 0 && this.xMove == 0) {
            this.currentFrame = this.lastFrame
        }
    }

    setXMoveAndYMove() {
        this.xMove = 0;
        this.yMove = 0;

        if (!this.pathToPlayer || this.pathToPlayer.length === 0) {
            return;
        }

        const halfWidth = this.width / 2;   // 16 for a 32x32 sprite
        const halfHeight = this.height / 2; // 16 for a 32x32 sprite

        let firstWayPoint = this.pathToPlayer[0];
        let dx = firstWayPoint.x - (this.x + halfWidth);
        let dy = firstWayPoint.y - (this.y + halfHeight);
        let distance = Math.hypot(dx, dy);

        // Pop reached waypoints so the enemy advances through the path
        if (distance <= this.speed) {
            this.pathToPlayer.shift();

            if (this.pathToPlayer.length === 0) {
                return;
            }

            firstWayPoint = this.pathToPlayer[0];
            dx = firstWayPoint.x - (this.x + halfWidth);
            dy = firstWayPoint.y - (this.y + halfHeight);
            distance = Math.hypot(dx, dy);
        }

        if (distance > 0) {
            const roundedX = Math.round((dx / distance)*this.speed*2) / 2;
            const roundedY = Math.round((dy / distance)*this.speed*2) / 2;

            this.xMove = roundedX;
            this.yMove = roundedY;
        }
    }



    checkAttacks() {
       this.attackTimer += 1;
       let player = this.handler.getEntityManager().getPlayer()
       if (this.getCollisionBounds(this.xMove,0).intersects(player.getCollisionBounds(0,0)) ||
            this.getCollisionBounds(0,this.yMove).intersects(player.getCollisionBounds(0,0))
            ) {
                if (this.attackTimer >= 20) {
                    player.hurt(1);
                    this.attackTimer = 0
                }
          
       }
    }

    findPathTowardsTargetOrRetreat() {
        let player = this.handler.getEntityManager().getPlayer();

        let dxToplayer = this.handler.getEntityManager().getPlayer().x - this.x;
        let dyToplayer = this.handler.getEntityManager().getPlayer().y - this.y
        let distanceToPlayer = Math.hypot(dxToplayer, dyToplayer);
        
            if (distanceToPlayer < 300) {
                let retreatTarget = this.findRetreatTarget();
                this.pathToPlayer = this.handler.getCollisionBox().findPathFromEntityToGoal(retreatTarget, this);
            } else if (distanceToPlayer > 330) {
              this.pathToPlayer = this.handler.getCollisionBox().findPathFromEntityToGoal(player, this);
            } else {
                this.pathToPlayer = [];
            }
    }



    tick() {
        this.animateDown.tick();
		this.animateUp.tick();
		this.animateLeft.tick();
		this.animateRight.tick();
		
		this.animateUpRight.tick();
		this.animateUpLeft.tick();
		this.animateDownRight.tick();
		this.animateDownLeft.tick();

        this.setCurrentFrame();

        if (this.repathTimer >= 25) {
            this.findPathTowardsTargetOrRetreat();
            this.repathTimer = 0
        } else {
            this.repathTimer += 1;
        }
        


        this.setXMoveAndYMove()
        this.move();
        this.checkAttacks();
    }

    render(context) {
        if (this.currentFrame == null) {
            this.currentFrame = Assets.enemy;
        }

        let width = 32;
        let height = 48;

        context.fillStyle = "#e9120e";
        context.fillRect(
            this.x - this.handler.getGameCamera().xOffSet, 
            this.y - 12 - this.handler.getGameCamera().yOffSet, 
            (this.health/10)*32,
             6);

        context.strokeStyle = "#e9120e";
        context.lineWidth = 1;
        context.strokeRect(this.x - this.handler.getGameCamera().xOffSet, 
            this.y - 12 - this.handler.getGameCamera().yOffSet, 
            32,
             6);
    
        context.drawImage(this.currentFrame, 
                            this.x - this.handler.getGameCamera().xOffSet, 
                            this.y - 12 - this.handler.getGameCamera().yOffSet, 
                            width, 
                            height); 


        // context.fillStyle = "red";
        // context.fillRect(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet,
        //                 this.y + this.bounds.y - this.handler.getGameCamera().yOffSet, 
        //                 this.bounds.width, 
        //                 this.bounds.height)
    }



    findRetreatTarget(tileSize = 8): { x: number; y: number } | null {
    const player = this.handler.getEntityManager().getPlayer();
    const enemyCenterX = this.x + this.width / 2;
    const enemyCenterY = this.y + this.height / 2;
    const playerCenterX = player.x + player.width / 2;
    const playerCenterY = player.y + player.height / 2;

    const awayAngle = Math.atan2(enemyCenterY - playerCenterY, enemyCenterX - playerCenterX);

    // Check 360px away first, then 260px and 180px if in a tight room
    const distances = Array.of(360, 260, 180);
    const angleOffsets = Array.of(0, 0.5, -0.5, 1.0, -1.0, 1.5, -1.5, 2.1, -2.1);

    for (const dist of distances) {
        for (const offset of angleOffsets) {
            const angle = awayAngle + offset;
            const rawX = playerCenterX + Math.cos(angle) * dist;
            const rawY = playerCenterY + Math.sin(angle) * dist;

            // Snap to the 32x32 grid tile
            const gx = Math.floor(rawX / tileSize);
            const gy = Math.floor(rawY / tileSize);

            if (gx >= 0 && gy >= 0) {
                const centerX = gx * tileSize + tileSize / 2;
                const centerY = gy * tileSize + tileSize / 2;

                if (this.isSpotFree(centerX, centerY, tileSize)) {
                    return { x: centerX, y: centerY };
                }
            }
        }
    }

    return null;
}

    isSpotFree(centerX: number, centerY: number): boolean {
        let collisionGrid = this.handler.getCollisionBox().collisionGrid;
        let cellToCheckX = Math.floor(centerX/8)
        let cellToCheckY = Math.floor(centerY/8)

        let boundsCheck = cellToCheckX >= 0 && cellToCheckX < collisionGrid.length && cellToCheckY >= 0 && cellToCheckY < collisionGrid.length

        if (boundsCheck)    {
            let targetCell = collisionGrid[cellToCheckX][cellToCheckY]
            if (targetCell === 2 || targetCell === 1) {
                return false;
            } else {
                return true;
            }
        }
         
        return false;
    }

}

export { ZombieBomber }