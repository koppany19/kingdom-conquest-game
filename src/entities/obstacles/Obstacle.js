import Entity from "../Entity";

class Obstacle extends Entity {
    constructor(x, y, type, passableBy) {
        super(x, y, "Obstacle");
        this.type = type;
        this.passableBy = passableBy;
        this.isPassable = false;
    }

    canPass(character) {
        return this.passableBy.includes(character);
    }
}