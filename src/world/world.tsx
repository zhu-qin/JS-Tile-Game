import {WorldOne} from './world_one.tsx';
import {Tile} from '../tiles/tile.tsx';
import {EntityManager} from "../entities/entity_manager.tsx";
import {Tree} from "../entities/static_entities/tree.tsx";
import {Zombie} from "../entities/creatures/zombie.tsx";
import {ZombieBomber} from "../entities/creatures/zombie_bomber.tsx";

import { CollisionBox } from '../enemy_pathing_code/collision_box.tsx';
import {Player} from "../entities/creatures/player.tsx";


class World {
    handler: Handler;
    grid: number[][];
    currentWorld: Object;
    gameWidth: number;
    gameHeight: number;
    spawnX: number;
    spawnY: number;
    worldString: string;

    entityManager: EntityManager;
    collisionBox: CollisionBox;

    constructor(handler: Handler) {
        this.handler = handler
        this.handler.setWorld(this);
        this.loadWorld(WorldOne);
        this.entityManager = new EntityManager(handler);
        this.collisionBox = new CollisionBox(handler);
        this.createStaticEntities();
        this.addPlayer();
    }

    
    addPlayer() {
        this.player = new Player(this.handler, 200, 200);
        this.player.x = this.spawnX;
        this.player.y = this.spawnY;
        this.entityManager.addPlayer(this.player);
    }

    createStaticEntities() {
        this.loadStaticEntities();
        
        this.entityManager.addEntity(new Zombie(this.handler, 400, 400))
        this.entityManager.addEntity(new Zombie(this.handler, 700, 500))
        this.entityManager.addEntity(new Zombie(this.handler, 800, 800))

        this.entityManager.addEntity(new ZombieBomber(this.handler, 450, 450))
        this.entityManager.addEntity(new ZombieBomber(this.handler, 750, 550))
        this.entityManager.addEntity(new ZombieBomber(this.handler, 850, 850))


    }

    loadWorld(world) {
        this.currentWorld = world;
        this.gameWidth = world.gameWidth;
        this.gameHeight = world.gameHeight;
        this.spawnX = world.spawnX;
        this.spawnY = world.spawnY;
        this.worldString = world.worldString;

        this.grid = Array.from({ length: this.gameWidth }, () =>
            Array.from({ length: this.gameHeight }, () => 0)
        );

        let stringWithNoSpaces = this.worldString.replace(/\s+/g, "");

        for (let y = 0; y < this.gameHeight; y ++) {
            for (let x = 0; x < this.gameWidth; x++) {
                this.grid[x][y] = parseInt(stringWithNoSpaces[x + y*this.gameHeight])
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
        this.collisionBox.tick();
        this.entityManager.tick();
    }

    render(context) {
          for (let y = 0; y < this.gameHeight; y ++) {
            for (let x = 0; x < this.gameWidth; x++) {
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