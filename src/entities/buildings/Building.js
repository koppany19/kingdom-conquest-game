import Entity from "../Entity";

class Building extends Entity {
    constructor(x, y, type = "Building", health = 75, owner = null, productionTime, cost = {}, maxHealth = health) {
        // Buildings are not passable
        super(x, y, type, health, false, owner, maxHealth);
        this.productionTime = productionTime;
        this.cost = cost; // {resourceType: amount, owner}
    }

}

export default Building;
