import ResourceSite from "../ResourceSite";

class Forest extends ResourceSite{
    constructor(x, y, owner) {
        super(x, y, "wood", 2, owner);
    }
}

export default Forest;