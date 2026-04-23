import ResourceSite from "../ResourceSite";

class Farm extends ResourceSite{
    constructor(x, y, owner) {
        super(x, y, "wheat", 2, owner);
    }
}

export default Farm;