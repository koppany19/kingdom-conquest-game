import { buildBarrack, buildResourceSite } from './BuildingService';
import { BUILD_COSTS } from './costs';

import Peasant from '../entities/unit/workers/Peasant/Peasant';


class MockBarrack {
    constructor(x, y, owner) {
        this.x = x; this.y = y; this.owner = owner;
    }
}
class MockFarm {
    constructor(x, y, owner) {
        this.x = x; this.y = y; this.owner = owner;
    }
}
class MockMainBuilding {
    constructor(x, y, owner) {
        this.x = x; this.y = y; this.owner = owner;
    }
}



class MockLumberjack {
    canBuildType = jest.fn(() => true);
    checkBuild = jest.fn(() => { return true; });
}

class MockPeasant {
    canBuildType = jest.fn(() => true);
    checkBuild = jest.fn(() => true);
}


const createMockPlayer = (overrides = {}) => ({
    id: 'A',
    wood: 100,
    gold: 100,
    wheat: 100,
    actionPoints: 3,
    buildings: [new MockMainBuilding(1, 1, 'A')],
    characters: [new MockLumberjack()],
    ...overrides,
});

describe('BuildingService - Építési Logika Tesztelése', () => {

    const BARRACK_COST = BUILD_COSTS.Barrack.cost;
    const BARRACK_AP = BUILD_COSTS.Barrack.ap;
    const FARM_AP = BUILD_COSTS.Farm.ap;

    test('1. Sikeres Barakk építés esetén levonja a költséget és AP-t', () => {
        const initialPlayer = createMockPlayer();
        const initialAP = 3;

        const result = buildBarrack(initialPlayer, 5, 5, initialAP);

        expect(result.newPlayerState.wood).toBe(initialPlayer.wood - BARRACK_COST.wood);
        expect(result.newPlayerState.gold).toBe(initialPlayer.gold - BARRACK_COST.gold);
        expect(result.newAP).toBe(initialAP - BARRACK_AP);

        expect(result.newBuilding).toBeDefined();
        expect(result.newPlayerState.buildings.length).toBe(initialPlayer.buildings.length + 1);
    });


    test('2. Hiba: Nincs elég nyersanyag', () => {
        const woodNeed = BARRACK_COST.wood;
        const goldNeed = BARRACK_COST.gold;
        const insufficientPlayer = createMockPlayer({ wood: 10 });
        expect(() => {
            buildBarrack(insufficientPlayer, 5, 5, 3);
        }).toThrow(`Nincs elég nyersanyag. \n Szükséges: ${woodNeed} fa és ${goldNeed} arany.`);
    });

    test('3. Hiba: Nincs elég Action Point ', () => {
        const apNeeded = BARRACK_AP;
        const insufficientAPPlayer = createMockPlayer();
        expect(() => {
            buildBarrack(insufficientAPPlayer, 5, 5, 0);
        }).toThrow(`Nincs elég Action Point. Szükséges: ${apNeeded}.`);
    });

    test('4. Sikeres Farm építés esetén levonja a költséget, és megtalálja a munkást', () => {
        const initialAP = 3;

        const initialPlayer = createMockPlayer({
            characters: [new MockLumberjack(), new Peasant(0, 0, 'A')],
        });

        const result = buildResourceSite(initialPlayer, 'Farm', 7, 7, initialAP);

        expect(result.newBuilding).toBeDefined();
        expect(result.newAP).toBe(initialAP - FARM_AP);
        expect(result.newPlayerState.buildings.length).toBe(initialPlayer.buildings.length + 1);
    });


    test('5. Hiba: Nincs megfelelő munkás (MissingWorker kivételt dob)', () => {
        const playerWithoutPeasant = createMockPlayer({
            characters: [new MockLumberjack()],
        });

        expect(() => {
            buildResourceSite(playerWithoutPeasant, 'Farm', 7, 7, 3);
        }).toThrow('MissingWorker');
    });


    test('6. Hiba: Nincs elég AP Resource Site építésére', () => {
        const playerWithPeasant = createMockPlayer({
            characters: [new Peasant(0, 0, 'A')],
        });

        const apNeeded = FARM_AP;

        expect(() => {
            buildResourceSite(playerWithPeasant, 'Farm', 7, 7, 0);
        }).toThrow(`Nincs elég Action Point. Szükséges: ${apNeeded}.`);
    });

});