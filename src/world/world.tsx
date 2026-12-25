import {WorldOne} from './world_one.tsx';
import {Tile} from '../tiles/tile.tsx';
import {EntityManager} from "../entities/entity_manager.tsx";
import {Tree} from "../entities/static_entities/tree.tsx";
import {Zombie} from "../entities/creatures/zombie.tsx";
import {ZombieBomber} from "../entities/creatures/zombie_bomber.tsx";

import { CollisionBox } from '../enemy_pathing_code/collision_box.tsx';
import {Player} from "../entities/creatures/player.tsx";
import {EnemyPortal} from "../entities/static_entities/enemy_portal.tsx";
import {EnemyFire} from "../entities/projectiles/enemy_fire.tsx";
import {PlayerFireBall} from "../entities/projectiles/player_fireball.tsx";


class World {
    static levels: Record<number, Object> = {
        0: {
            level: 1,
            zombieCount: 0,
            zombieBomberCount: 2,
            enemyFireDamage: 4
        },
        40: {
            level: 2,
            zombieCount: 0,
            zombieBomberCount: 3,
            enemyFireDamage: 7,

        },
        100: {
            level: 3,
            zombieCount: 1,
            zombieBomberCount: 4,
            enemyFireDamage: 12,
        },
        180: {
            level: 4,
            zombieCount: 1,
            zombieBomberCount: 5,
            enemyFireDamage: 19,
        },
        260: {
            level: 5,
            zombieCount: 1,
            zombieBomberCount: 6,
            enemyFireDamage: 30,
        },
    };


    handler: Handler;
    grid: number[][];
    currentWorld: Object;
    worldWidth: number;
    worldHeight: number;
    spawnX: number;
    spawnY: number;
    worldString: string;

    entityManager: EntityManager;
    collisionBox: CollisionBox;
    score: number = 0;
    currentLevel: number = 1;

    constructor(handler: Handler) {
        this.handler = handler
        this.handler.setWorld(this);
        this.loadWorld(WorldOne);
        this.entityManager = new EntityManager(handler);
        this.createStaticEntities();
        this.collisionBox = new CollisionBox(handler);
        this.addPlayer();

    }

    addPlayer() {
        this.player = new Player(this.handler, 200, 200);
        this.player.x = this.spawnX;
        this.player.y = this.spawnY;
        this.entityManager.addPlayer(this.player);
    }

    resetToLevelOne() {
        Player.maxHealth = 30;
        PlayerFireBall.fireBallDamage = 3;
        EnemyPortal.numberOfZombies = 0;
        EnemyPortal.numberOfZombieBombers = 2;
        EnemyFire.levelDamage = 4;
        this.currentLevel = 1;

    }

    createStaticEntities() {
        this.loadStaticEntities();
        this.entityManager.addEntity(new EnemyPortal(this.handler, 240, 816))
        this.entityManager.addEntity(new EnemyPortal(this.handler, 816, 240))
        this.entityManager.addEntity(new EnemyPortal(this.handler, 720, 816))
    }

    loadWorld(world) {
        this.currentWorld = world;
        this.worldWidth = world.worldWidth;
        this.worldHeight = world.worldHeight;
        this.spawnX = world.spawnX;
        this.spawnY = world.spawnY;
        this.worldString = world.worldString;

        this.grid = Array.from({ length: this.worldWidth }, () =>
            Array.from({ length: this.worldHeight }, () => 0)
        );

        let stringWithNoSpaces = this.worldString.replace(/\s+/g, "");

        for (let y = 0; y < this.worldHeight; y ++) {
            for (let x = 0; x < this.worldWidth; x++) {
                this.grid[x][y] = parseInt(stringWithNoSpaces[x + y*this.worldHeight])
            }
        }
    }

    loadLevel() {
        let levels = [0, 40, 100, 180, 260, 500]
        for (let i = 0; i < levels.length - 1; i ++) {
            if (this.score >= levels[i] && this.score < levels[i + 1]) {
                let level = World.levels[levels[i]];
                EnemyPortal.numberOfZombies = level.zombieCount;
                EnemyPortal.numberOfZombieBombers = level.zombieBomberCount;
                EnemyFire.levelDamage = level.enemyFireDamage;
                this.currentLevel = level.level;
            }
        }
    }

    loadStaticEntities() {
        this.currentWorld.treeSpawns.forEach((treeSpawn) => {
            this.handler.getEntityManager().addEntity(new Tree(this.handler, treeSpawn.x, treeSpawn.y));
        })
    }

    getTile(x, y) {
        return Tile.tiles[this.grid[x][y]]
    }   

    tick() {
        this.loadLevel();
        // this.collisionBox.tick();
        this.entityManager.tick();
    }

    render(context) {
        let gameCamera = this.handler.getGameCamera()

        let xStart = Math.max(0, Math.floor(gameCamera.xOffSet/Tile.TILE_WIDTH));
        let xEnd = Math.min(this.worldWidth, Math.floor((gameCamera.xOffSet + this.handler.getGame().width)/Tile.TILE_WIDTH + 1));

        let yStart = Math.max(0, Math.floor(gameCamera.yOffSet/Tile.TILE_HEIGHT));
        let yEnd = Math.min(this.worldHeight, Math.floor((gameCamera.yOffSet + this.handler.getGame().height)/Tile.TILE_HEIGHT + 1));

          for (let y = yStart; y < yEnd; y ++) {
            for (let x = xStart; x < xEnd; x++) {
                let tileToRender = this.getTile(x,y)
                tileToRender.render(context, 
                    Math.floor(x*Tile.TILE_WIDTH - this.handler.getGameCamera().xOffSet), 
                    Math.floor(y*Tile.TILE_HEIGHT - this.handler.getGameCamera().yOffSet));
            }
        }

        // this.collisionBox.render(context);
        this.entityManager.render(context);
    }
}

export {World}