import Unit from "../Unit";
import {BUILD_COSTS} from "../../../helpers/costs.js";


class Worker extends Unit {
  constructor(x, y, resourceType) {
    super(x, y, "worker", 10, 5, 2, 50);
    this.resourceType = resourceType;
  }
  canBuildType(buildingType) {
    return buildingType === "building";
  }
  checkBuild(buildingKey, playerResources, playerAP, hasMainBuilding) {
    const costData = BUILD_COSTS[buildingKey];

    if (!costData) throw new Error("Ismeretlen épület.");

    if (buildingKey === "MainBuilding" && hasMainBuilding) {
      throw new Error("Játékosonként csak egy Főépület építhető.");
    }

    if (!this.canBuildType(costData.type)) {
      throw new Error(`A(z) ${this.constructor.name} nem tud ${costData.entityName} típusú épületet építeni.`);
    }

    if (playerAP < costData.ap) {
      throw new Error(`Nincs elég Action Point. Szükséges: ${costData.ap}.`);
    }
    if (playerResources.wood < costData.cost.wood || playerResources.gold < costData.cost.gold) {
      throw new Error("Nincs elegendő nyersanyag.");
    }

    return true;
  }
}
export default Worker;
