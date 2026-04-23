import Lumberjack from "../entities/unit/workers/Lumberjack/Lumberjack";
import Miner from "../entities/unit/workers/Miner/Miner";
import Peasant from "../entities/unit/workers/Peasant/Peasant";
import MainBuilding from "../entities/buildings/MainBuilding/MainBuilding";

export function getInitialPlayer(playerID = "A") {
  const workerInitialPositions = playerID === "A" ? [7, 2] : [2, 11];

  const MAIN_BUILDING_POSITION = playerID === "A" ? [6, 1] : [1, 12];
  return {
    characters: [
      new Miner(...workerInitialPositions, playerID),
      new Peasant(...workerInitialPositions, playerID),
      new Lumberjack(...workerInitialPositions, playerID),
    ],
    buildings: [
      new MainBuilding(...MAIN_BUILDING_POSITION, playerID),
    ],
    wheat: 0,
    wood: 0,
    gold: 0,
  };
}

export default getInitialPlayer;