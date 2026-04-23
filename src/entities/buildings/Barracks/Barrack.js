import Building from "../Building.js";
import Soldier from "../../unit/Soldiers/Soldier.js";

class Barrack extends Building {
    constructor(x, y, owner) {
        super(x, y, "Barrack", 75, owner);
    }
    trainCharacter(type) {
        return new Soldier(0,0,type);
    }

}

export default Barrack;
