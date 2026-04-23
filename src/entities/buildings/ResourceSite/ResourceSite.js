import Building from "../Building";

class ResourceSite extends Building{
    constructor(x, y, resourceType, productionRatePerRound, owner) {
        super(x, y, "ResourceSite", 75, owner);
        this.resourceType = resourceType;
        this.productionRatePerRound = productionRatePerRound;
    }

    gather(worker) {
        console.log(`${worker.constructor.name} is gathering ${this.resourceType}`);
        return { [this.resourceType]: this.productionRatePerRound };
    }
}

export default ResourceSite;
