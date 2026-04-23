import Soldier from "../Soldier";

class Knight extends Soldier {
    constructor(x, y) {
        super(x, y, "Knight", 25, 10, 3, 75);
    }
}

export default Knight;