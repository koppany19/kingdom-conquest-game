export const BUILD_COSTS = {
    'MainBuilding': { wood: 40, gold: 20, ap: 2, type: 'building', entityName: 'Main', cost: { wood: 40, gold: 20 } },
    'Farm': { wood: 0, gold: 0, ap: 1, type: 'wheat', entityName: 'Farm', cost: { wood: 0, gold: 0 } },
    'Forest': { wood: 0, gold: 0, ap: 1, type: 'wood', entityName: 'Forest', cost: { wood: 0, gold: 0 } },
    'Mine': { wood: 20, gold: 0, ap: 1, type: 'gold', entityName: 'Mine', cost: { wood: 20, gold: 0 } },
    'Barrack': { wood: 30, gold: 10, ap: 1, type: 'building', entityName: 'Barrack', cost: { wood: 30, gold: 10 } },
};

export const BUILDABLE_ITEMS = ['Forest', 'Farm', 'Mine', 'Barrack'];
