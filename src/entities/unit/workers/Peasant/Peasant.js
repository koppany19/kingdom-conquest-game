import Entity from "../../../Entity";
import Worker from "../Worker";


class Peasant extends Worker {
  constructor(x, y) {
    super(x, y);
    this.resourceType = "wheat";
  }

  canBuildType(buildingType) {
    return buildingType === this.resourceType;
  }


}

export default Peasant;