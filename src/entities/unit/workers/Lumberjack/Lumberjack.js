import Worker  from "../Worker";


class Lumberjack extends Worker {
  constructor(x, y) {
    super(x, y);
    this.resourceType = "wood";
  }

  canBuildType(buildingType) {
    return buildingType === this.resourceType;
  }

}

export default Lumberjack;