import Unit from "../Unit";

class Soldier extends Unit {
    constructor(x, y, name, attack, defense, movement, maxHP) {
        super(x, y, name, attack, defense, movement, maxHP, false);
    }
}

export default Soldier;