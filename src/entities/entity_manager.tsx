class EntityManager {

    entities: Entity[] = [];
    projectiles: Entity[] = [];
    enemyProjectiles: Object[] = [];
    handler: Handler;
    player: Player;

    constructor(handler: Handler) {
        this.handler = handler;
    }

    getEntities() {
        return this.entities;
    }

    addProjectile(entity: Entity) {
        this.projectiles.push(entity);
    }

    addEnemyProjectile(object: Object) {
        this.enemyProjectiles.push(object);
    }

    removeEnemyProjectile(object: Object) {
        let indexOfObject = this.enemyProjectiles.indexOf(object);
        this.enemyProjectiles.splice(indexOfObject, 1);
    }

    getPlayer() {
        return this.player;
    }
 
    addPlayer(player: Player) {
        this.entities = this.entities.filter((entity) => entity !== this.player);
        this.player = player;
        this.entities.push(player);
    }

    addEntity(entity: Entity) {
        this.entities.push(entity);
    }

    removeEntity(entity: Entity) {
        let indexOfEntity = this.entities.indexOf(entity);
        this.entities.splice(indexOfEntity, 1);
    }

    removeProjectile(projectile: Entity) {
        let indexOfProjectile = this.projectiles.indexOf(projectile);
        this.projectiles.splice(indexOfProjectile, 1);
    }

    

    tick() {
        this.entities.forEach((entity) => {
            entity.tick();
        })
        this.projectiles.forEach((entity) => {
            entity.tick();
        })
        this.enemyProjectiles.forEach((entity) => {
            entity.tick();
        })

        this.entities = this.entities.filter((e) => e.active);

        this.entities.sort((a, b) => (a.y + a.height) - (b.y + b.height));
    }

    render(context) {

        
        this.entities.forEach((entity) => {
            entity.render(context);
        })

        this.projectiles.forEach((entity) => {
            entity.render(context);
        })

        this.enemyProjectiles.forEach((entity) => {
            entity.render(context);
        })
    }

}

export {EntityManager}