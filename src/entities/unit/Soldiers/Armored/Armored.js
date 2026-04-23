import Soldier from "../Soldier";

class Armored extends Soldier {
    constructor(x, y) {
        super(x, y, "Armored", 20, 10, 1, 65);
    }
}

export default Armored;