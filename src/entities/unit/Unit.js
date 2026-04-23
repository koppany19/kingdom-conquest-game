import Entity from "../Entity";

class Unit extends Entity {
    constructor(x, y, name, attack, defense, movement, maxHP) {
        super(x, y, "Unit", maxHP, true);
        this.name = name;
        this.attack = attack;
        this.defense = defense;
        this.movement = movement;
    }

    move(dx, dy) {
        this.x = dx;
        this.y = dy;
    }

    attackTarget(target) {
        target.takeDamage(this.attack - this.defense);
    }
}

export default Unit;