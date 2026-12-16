class EntityManager {

    entities: Entity[] = [];
    handler: Handler;
    player: Player;

    constructor(handler: Handler) {
        this.handler = handler;
    }

    getEntities() {
        return this.entities;
    }

    getPlayer() {
        return this.player;
    }
 
    addPlayer(player: Player) {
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

    tick() {
        this.entities.forEach((entity) => {
            entity.tick();
        })
    }

    render(context) {
        this.entities.sort((a, b) => (a.y + a.height) - (b.y + b.height));
        this.entities.forEach((entity) => {
            entity.render(context);
        })
    }

}

export {EntityManager}