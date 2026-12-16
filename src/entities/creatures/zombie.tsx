import {Creature} from './creature.tsx';


class Zombie extends Creature { 

    pathToPlayer: number[][];

    constructor(handler: Handler, x: number, y: number, width: number, height: number ) {
        super(handler, x, y, Creature.DEFAULT_CREATURE_WIDTH, Creature.DEFAULT_CREATURE_HEIGHT);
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
        this.xMove = dx / distance;
        this.yMove = dy / distance;
    }
}



    tick() {
        this.pathToPlayer = this.handler.getCollisionBox().findPathFromEntityToPlayer(this);
        this.setXMoveAndYMove()
        this.move();
    }

    render(context) {
        context.fillStyle = "red";
        context.fillRect(this.x + this.bounds.x - this.handler.getGameCamera().xOffSet,
                        this.y + this.bounds.y - this.handler.getGameCamera().yOffSet, 
                        this.bounds.width, 
                        this.bounds.height)
    }
}

export { Zombie }