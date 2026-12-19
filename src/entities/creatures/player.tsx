import {Creature} from './creature.tsx';
import { Assets } from '../../graphics/assets.tsx';
import { Animation } from '../../graphics/animation.tsx';
import { PlayerFireBall } from '../projectiles/player_fireball.tsx';
 
class Player extends Creature {
    animateUp: Animation = null;
    animateDown: Animation = null;
    animateLeft: Animation = null;
    animateRight: Animation = null;

    animateUpRight: Animation = null;
    animateUpLeft: Animation = null;
    animateDownRight: Animation = null;
    animateDownLeft: Animation = null;

    directionBasedOnMove: string = "D";

    lastFrame: Image = null;
    currentFrame: Image = null;

    attackTimer: number = 20;

    static projectileOffSet: Record<string, Object> = {
        "DR": {x: 16, y: 32},
        "DL": {x: 0, y: 32},
        "UR": {x: 16, y: 0},
        "UL": {x: 0, y: 0},
        "R": {x: 32, y: 20},
        "L": {x: 0, y: 20},
        "U": {x: 8, y: 0},
        "D": {x: 8, y: 48} 
    }

    constructor(handler, x, y ) {
        super(handler, x, y, Creature.DEFAULT_CREATURE_WIDTH, Creature.DEFAULT_CREATURE_HEIGHT);
        this.width = 32;
        this.height = 48;

        this.bounds.x = 8;
        this.bounds.y = 20;
        this.bounds.width = this.width - this.bounds.x*2;
        this.bounds.height = this.height - this.bounds.y;


        this.animateUp = new Animation(50, Assets.playerUp);
        this.animateDown = new Animation(50, Assets.playerDown);
        this.animateLeft = new Animation(50, Assets.playerLeft);
        this.animateRight = new Animation(50, Assets.playerRight);

        this.animateUpRight = new Animation(50, Assets.playerUpRight);
        this.animateUpLeft = new Animation(50, Assets.playerUpLeft);
        this.animateDownRight = new Animation(50, Assets.playerDownRight);
        this.animateDownLeft = new Animation(50, Assets.playerDownLeft);

        this.speed = 3;
    }

    hurt(damage: number) {
        this.health -= damage;
    }

    setCurrentFrame() {
        if (this.xMove > 0 && this.yMove > 0) {
            this.directionBasedOnMove = "DR"
            this.currentFrame = this.animateDownRight.getCurrentFrame();
        } else if (this.xMove < 0 && this.yMove > 0) {
            this.directionBasedOnMove = "DL"
            this.currentFrame = this.animateDownLeft.getCurrentFrame();
        } else if (this.xMove > 0 && this.yMove < 0) {
            this.directionBasedOnMove = "UR"
            this.currentFrame = this.animateUpRight.getCurrentFrame();
        } else if (this.xMove < 0 && this.yMove < 0) {
            this.directionBasedOnMove = "UL"
            this.currentFrame = this.animateUpLeft.getCurrentFrame();
        } else if (this.xMove > 0) {
            this.directionBasedOnMove = "R"
            this.currentFrame = this.animateRight.getCurrentFrame();
        } else if (this.xMove < 0) {
            this.directionBasedOnMove = "L"
            this.currentFrame = this.animateLeft.getCurrentFrame();
        } else if (this.yMove < 0) {
            this.directionBasedOnMove = "U"
            this.currentFrame = this.animateUp.getCurrentFrame();
        } else if (this.yMove > 0) {
            this.directionBasedOnMove = "D"
            this.currentFrame = this.animateDown.getCurrentFrame();
        }
        
        this.lastFrame = this.currentFrame;

        if (this.yMove == 0 && this.xMove == 0) {
            this.currentFrame = this.lastFrame
        }
    }


    checkFireBallInput() {
        let isFiring = this.handler.getKeyManager().isFiring;
        this.attackTimer += 1;

        if (isFiring && this.attackTimer >= 20) {
            // this.topDownArcProjectile = new TopDownArcProjectile(this.x, this.y, 500, 500);
            this.attackTimer = 0;
            let fireBall = new PlayerFireBall(this.handler, 
                this.x + Player.projectileOffSet[this.directionBasedOnMove].x, 
                this.y + Player.projectileOffSet[this.directionBasedOnMove].y);
            fireBall.setDirection(this.directionBasedOnMove);
            this.handler.getEntityManager().addProjectile(fireBall);
        }
    }


    tick() {
        if (this.topDownArcProjectile) {
            this.topDownArcProjectile.update(1);
        }
       

        this.checkFireBallInput();
        this.animateDown.tick();
		this.animateUp.tick();
		this.animateLeft.tick();
		this.animateRight.tick();
		
		this.animateUpRight.tick();
		this.animateUpLeft.tick();
		this.animateDownRight.tick();
		this.animateDownLeft.tick();

        this.setCurrentFrame();


        this.xMove = 0;
        this.yMove = 0;
        
        if (this.handler.getKeyManager().getDirection().up) {     
            this.yMove = -this.speed;
        }
        if (this.handler.getKeyManager().getDirection().down) {     
            this.yMove = this.speed;
        }   
        if (this.handler.getKeyManager().getDirection().left) {     
            this.xMove = -this.speed;
        }   
        if (this.handler.getKeyManager().getDirection().right) {     
            this.xMove = this.speed;
        }
        this.move();
        this.handler.getGameCamera().centerOnEntity(this);
    }

    render(context) {
        if (this.currentFrame == null) {
            this.currentFrame = Assets.player;
        }

        context.fillStyle = "#0f52cffc";
        context.fillRect(
            this.x - this.handler.getGameCamera().xOffSet, 
            this.y - 2 - this.handler.getGameCamera().yOffSet, 
            (this.health/10)*32,
             6);

        context.strokeStyle = "#0f52cffc";
        context.lineWidth = 1;
        context.strokeRect(this.x - this.handler.getGameCamera().xOffSet, 
            this.y - 2 - this.handler.getGameCamera().yOffSet, 
            32,
             6);
    
        context.drawImage(this.currentFrame, 
                            this.x - this.handler.getGameCamera().xOffSet, 
                            this.y - this.handler.getGameCamera().yOffSet, 
                            this.width, 
                            this.height); 

        // context.fillStyle = "red";
        // context.fillRect(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet,
        //                 this.y + this.bounds.y - this.handler.getGameCamera().yOffSet, 
        //                 this.bounds.width, 
        //                 this.bounds.height);
        // if (this.topDownArcProjectile) {
        //     this.topDownArcProjectile.draw(context);
        // }
    }

    
}


class TopDownArcProjectile {
  constructor(startX, startY, targetX, targetY, duration = 100, maxHeight = 60) {
    this.startX = startX;
    this.startY = startY;
    this.targetX = targetX;
    this.targetY = targetY;
    this.duration = duration;
    this.maxHeight = maxHeight;
    this.elapsed = 0;
    this.active = true;
  }

  update(dt) {
    this.elapsed += dt;
    if (this.elapsed >= this.duration) {
      this.elapsed = this.duration;
      this.active = false; // Trigger explosion / landing
    }
  }

  draw(ctx) {
    const t = this.elapsed / this.duration;

    // 1. Straight-line ground path
    const x = this.startX + (this.targetX - this.startX) * t;
    const y = this.startY + (this.targetY - this.startY) * t;

    // 2. Normalized height (0 at start/end, 1 at peak)
    const heightRatio = Math.sin(t * Math.PI);
    const z = heightRatio * this.maxHeight;

    // 3. Draw shadow offset diagonally on the terrain
    const shadowOffset = z * 0.6;
    const shadowScale = 1 - heightRatio * 0.35;
    ctx.fillStyle = `rgba(0, 0, 0, ${0.35 - heightRatio * 0.15})`;
    ctx.beginPath();
    ctx.arc(x + shadowOffset, y + shadowOffset, 6 * shadowScale, 0, Math.PI * 2);
    ctx.fill();

    // 4. Draw projectile scaling larger as it gets closer to the camera
    const projectileScale = 1 + heightRatio * 1.2; // Grows up to 2.2x size at peak
    ctx.fillStyle = '#ff5722';
    ctx.beginPath();
    ctx.arc(x, y, 6 * projectileScale, 0, Math.PI * 2);
    ctx.fill();
  }
}

export {Player}