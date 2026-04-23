import { BUILD_COSTS } from "./costs";
import Farm from "../entities/buildings/ResourceSite/Farm/Farm";
import GoldMine from "../entities/buildings/ResourceSite/Goldmine/GoldMine";
import Forest from "../entities/buildings/ResourceSite/Forest/Forest";
import Barrack from "../entities/buildings/Barracks/Barrack";
import MainBuilding from "../entities/buildings/MainBuilding/MainBuilding";
import Lumberjack from "../entities/unit/workers/Lumberjack/Lumberjack";
import Miner from "../entities/unit/workers/Miner/Miner";
import Peasant from '../entities/unit/workers/Peasant/Peasant';




function checkBuildRequirements(player, buildingKey, currentActionPoints) {
    const costData = BUILD_COSTS[buildingKey];

    if (!costData) { throw new Error(`Ismeretlen épület: ${buildingKey}.`); }

    const requiredWood = costData.cost?.wood || 0;
    const requiredGold = costData.cost?.gold || 0;

    if (player.wood < requiredWood || player.gold < requiredGold)
    {
        throw new Error(`Nincs elég nyersanyag. \n Szükséges: ${requiredWood} fa és ${requiredGold} arany.`);
    }
    if (currentActionPoints < costData.ap)
    {
        throw new Error(`Nincs elég Action Point. Szükséges: ${costData.ap}.`);
    }
    return true;
}


function validateResourceBuild(player, buildingKey, currentActionPoints) {
    let RequiredWorkerClass;
    switch (buildingKey)
    {
        case 'Forest':   RequiredWorkerClass = Lumberjack; break;
        case 'Farm':     RequiredWorkerClass = Peasant;    break;
        case 'Mine':     RequiredWorkerClass = Miner;      break;
        default:
            throw new Error("InvalidResourceBuildKey");
    }

    const costData = BUILD_COSTS[buildingKey];
    const worker = player.characters.find(c => c instanceof RequiredWorkerClass && c.canBuildType(costData.type));
    if (!worker) { throw new Error("MissingWorker"); }
    const hasMainBuilding = player.buildings.some(b => b instanceof MainBuilding);
    const playerResources = { wood: player.wood, gold: player.gold, wheat: player.wheat };
    worker.checkBuild(buildingKey, playerResources, currentActionPoints, hasMainBuilding);
    return worker;
}



export function buildBarrack(player, x, y, currentActionPoints) {
    const buildingKey = 'Barrack';
    const costData = BUILD_COSTS[buildingKey];
    checkBuildRequirements(player, buildingKey, currentActionPoints);
    const newBuilding = new Barrack(x, y, player.id);

    const newPlayerState = {
        ...player,
        wood: player.wood - (costData.cost?.wood || 0),
        gold: player.gold - (costData.cost?.gold || 0),
        buildings: [...player.buildings, newBuilding]
    };

    const newAP = Math.max(0, currentActionPoints - costData.ap);
    return {
        newPlayerState,
        newAP,
        newBuilding
    };
}


export function buildResourceSite(player, buildingKey, x, y, currentActionPoints) {

    const costData = BUILD_COSTS[buildingKey];
    validateResourceBuild(player, buildingKey, currentActionPoints);

    let newBuilding;
    switch (buildingKey)
    {
        case 'Farm': newBuilding = new Farm(x, y, player.id); break;
        case 'Forest': newBuilding = new Forest(x, y, player.id); break;
        case 'Mine': newBuilding = new GoldMine(x, y, player.id); break;
        default: throw new Error("UnknownResourceSite");
    }

    const newPlayerState = {
        ...player,
        wood: player.wood - (costData.cost?.wood || 0),
        gold: player.gold - (costData.cost?.gold || 0),
        buildings: [...player.buildings, newBuilding]
    };

    const newAP = Math.max(0, currentActionPoints - costData.ap);
    return {
        newPlayerState,
        newAP,
        newBuilding
    };
}