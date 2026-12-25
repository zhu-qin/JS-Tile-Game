import {Creature} from './creature.tsx';
import { Assets } from '../../graphics/assets.tsx';
import { Animation } from '../../graphics/animation.tsx';
import {EnemyFire} from '../projectiles/enemy_fire.tsx';
import {DeathAnimation} from '../static_entities/death_animation.tsx';
import {HealthPotion} from '../items/health_potion.tsx';
import {PowerPotion} from '../items/power_potion.tsx';
import {ClearPotion} from '../items/clear_potion.tsx';
 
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

    attackTimer: number = 40;
    repathTimer: number = 25;

  

    constructor(handler: Handler, x: number, y: number, width: number, height: number ) {
        super(handler, x, y, Creature.DEFAULT_CREATURE_WIDTH, Creature.DEFAULT_CREATURE_HEIGHT);
        this.speed = 2;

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
        let player = this.handler.getEntityManager().getPlayer();

        let dxToplayer = player.x - this.x;
        let dyToplayer = player.y - this.y
        let distanceToPlayer = Math.hypot(dxToplayer, dyToplayer);

       this.attackTimer += 1;
            if (this.attackTimer >= 100 && distanceToPlayer < 350) {
                let topDownArcProjectile = new TopDownArcProjectile(this.handler, this, player);
                this.handler.getEntityManager().addEnemyProjectile(topDownArcProjectile);
                this.attackTimer = 0
            }
          
       
    }

    findPathTowardsTargetOrRetreat() {
        let player = this.handler.getEntityManager().getPlayer();

        let dxToplayer = player.x - this.x;
        let dyToplayer = player.y - this.y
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
        if (this.handler.getEntityManager().getPlayer().active === false) {
            return
        }
  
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
            (this.health/Creature.DEFAULT_HEALTH)*32,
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

    die() {
        const roll1To10 = Math.floor(Math.random() * 10) + 1;
        let functionToRun = undefined;

        if (roll1To10 >= 1 && roll1To10 <=6) {
            functionToRun = () => {
                this.handler.getEntityManager().addEntity(new HealthPotion(this.handler, this.x, this.y))
            };
        } else if (roll1To10 > 6 && roll1To10 <= 8) {
            functionToRun = () => {
                this.handler.getEntityManager().addEntity(new PowerPotion(this.handler, this.x, this.y))
            };
        } else if (roll1To10 > 8 && roll1To10 <= 10) {
             functionToRun = () => {
                this.handler.getEntityManager().addEntity(new ClearPotion(this.handler, this.x, this.y))
            };
        }
        

        let deathAnimation = new DeathAnimation(this.handler, this.x, this.y, functionToRun);
        this.handler.getEntityManager().addEntity(deathAnimation);
        this.handler.getWorld().score += 10;
    }

}

export { ZombieBomber }



class TopDownArcProjectile {
  constructor(handler: Handler, entity, player, duration = 100, maxHeight = 60) {
    this.entity = entity;
    this.player = player;
    this.startX = entity.x+ entity.width/2;
    this.startY = entity.y + entity.height/2;
    this.targetX = player.x + player.width/2;
    this.targetY = player.y + player.height/2;
    this.duration = duration;
    this.maxHeight = maxHeight;
    this.handler = handler;
    this.elapsed = 0;
    this.active = true;
    this.spinningRockAnimation = new Animation(50, Assets.spinningRock);
    this.currentFrame = this.spinningRockAnimation.getCurrentFrame();
  }

  tick() {
    this.spinningRockAnimation.tick()


    if (!this.active) {
        return
    }
    this.elapsed += 1;
    if (this.elapsed >= this.duration) {
      this.elapsed = this.duration;
      this.active = false;
      this.handler.getEntityManager().removeEnemyProjectile(this);
      this.handler.getEntityManager().addEntity(new EnemyFire(this.handler, this.targetX - this.entity.width/2, this.targetY - 8));
     
    }
  }

  render(context) {
    const t = this.elapsed / this.duration;

    // 1. Straight-line ground path
    const x = this.startX + (this.targetX - this.startX) * t - this.handler.getGameCamera().xOffSet;
    const y = this.startY + (this.targetY - this.startY) * t - this.handler.getGameCamera().yOffSet;

    // 2. Normalized height (0 at start/end, 1 at peak)
    const heightRatio = Math.sin(t * Math.PI);
    const z = heightRatio * this.maxHeight;

    // 3. Draw shadow offset diagonally on the terrain
    const shadowOffset = z * 0.6;
    const shadowScale = 1 - heightRatio * 0.35;
    context.fillStyle = `rgba(0, 0, 0, ${0.35 - heightRatio * 0.15})`;
    context.beginPath();
    context.arc(x + shadowOffset, y + shadowOffset, 6 * shadowScale, 0, Math.PI * 2);
    context.fill();

    // 4. Draw projectile scaling larger as it gets closer to the camera
    const projectileScale = 1 + heightRatio * 1.3; // Grows up to 2.2x size at peak
    // context.fillStyle = '#ff5722';
    // context.beginPath();
    // context.arc(x, y, 6 * projectileScale, 0, Math.PI * 2);
    // context.fill();

    // const projectileScale = 1 + heightRatio * 1.2; // Grows up to 2.2x size at peak
    const baseWidth = 16;  // Replace with your sprite's base width
    const baseHeight = 16; // Replace with your sprite's base height

    const drawWidth = baseWidth * projectileScale;
    const drawHeight = baseHeight * projectileScale;

    this.currentFrame = this.spinningRockAnimation.getCurrentFrame();
    context.drawImage(
      this.currentFrame,
      x - drawWidth / 2,
      y - drawHeight / 2,
      drawWidth,
      drawHeight
    );
  
  


  }
}

export {TopDownArcProjectile}