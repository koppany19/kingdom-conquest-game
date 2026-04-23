import Worker from "../Worker";


class Miner extends Worker {
  constructor(x, y) {
    super(x, y);
    this.resourceType = "gold";
  }

  canBuildType(buildingType) {
    return buildingType === this.resourceType;
  }

}

export default Miner;