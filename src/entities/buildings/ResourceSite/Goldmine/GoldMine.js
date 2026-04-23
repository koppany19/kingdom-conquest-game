import ResourceSite from "../ResourceSite";

class GoldMine extends ResourceSite{
    constructor(x, y, owner) {
        super(x, y, "gold", 3, owner);
    }
}

export default GoldMine;