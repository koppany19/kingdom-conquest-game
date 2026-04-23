import { isAdjacentToBuilding, getCharacterCountAtCell, getRandomEmptyCell, getRandomEmptyArea, placeRandomFeaturesOnMap } from "./mapHelpers.js";

function makeEntity(x, y) {
  return {
    getX: () => x,
    getY: () => y,
  };
}

describe("isAdjacentToBuilding", () => {
  test("returns true when building is on the same cell", () => {
    const buildings = [makeEntity(6, 1)];
    expect(isAdjacentToBuilding(6, 1, buildings)).toBe(true);
  });

  test("returns true for orthogonally adjacent cell", () => {
    const buildings = [makeEntity(5, 1)];
    expect(isAdjacentToBuilding(6, 1, buildings)).toBe(true);
  });

  test("returns true for diagonally adjacent cell", () => {
    const buildings = [makeEntity(5, 0)];
    expect(isAdjacentToBuilding(6, 1, buildings)).toBe(true);
  });

  test("returns false for non-adjacent building", () => {
    const buildings = [makeEntity(8, 1)];
    expect(isAdjacentToBuilding(6, 1, buildings)).toBe(false);
  });

  test("returns false when buildings array is empty", () => {
    expect(isAdjacentToBuilding(0, 0, [])).toBe(false);
  });
});

describe("getCharacterCountAtCell", () => {
  test("returns 0 for empty or non-array characters", () => {
    expect(getCharacterCountAtCell([], 1, 1)).toBe(0);
    expect(getCharacterCountAtCell(null, 1, 1)).toBe(0);
  });

  test("counts multiple characters at the same cell", () => {
    const chars = [makeEntity(2, 3), makeEntity(2, 3), makeEntity(2, 3)];
    expect(getCharacterCountAtCell(chars, 2, 3)).toBe(3);
  });

  test("ignores entries without getX/getY and different positions", () => {
    const chars = [
      makeEntity(4, 4),
      { getX: () => 4 }, // missing getY
      { getY: () => 4 }, // missing getX
      null,
      undefined,
      makeEntity(1, 1),
    ];
    expect(getCharacterCountAtCell(chars, 4, 4)).toBe(1);
    expect(getCharacterCountAtCell(chars, 1, 1)).toBe(1);
  });
});

describe("getRandomEmptyCell", () => {
  test("returns a valid empty coordinate within bounds and not adjacent to initial buildings", () => {
    const rows = 5, cols = 5;
    const map = Array.from({ length: rows }, () => Array(cols).fill(null));
    const initialBuildings = [makeEntity(2, 2)];
    const coord = getRandomEmptyCell(initialBuildings, map);
    expect(coord).not.toBeNull();
    const [x, y] = coord;
    expect(x).toBeGreaterThanOrEqual(0);
    expect(x).toBeLessThan(rows);
    expect(y).toBeGreaterThanOrEqual(0);
    expect(y).toBeLessThan(cols);
    expect(map[x][y]).toBeNull();
    expect(isAdjacentToBuilding(x, y, initialBuildings)).toBe(false);
  });

  test("returns null for invalid or empty map input", () => {
    expect(getRandomEmptyCell([], null)).toBeNull();
    expect(getRandomEmptyCell([], [])).toBeNull();
  });

  test("returns null when no suitable empty cell exists (map fully occupied)", () => {
    const map = Array.from({ length: 3 }, () => Array(3).fill("filled"));
    const initialBuildings = [makeEntity(1, 1)];
    expect(getRandomEmptyCell(initialBuildings, map)).toBeNull();
  });

  test("avoids adjacency to any of multiple initial buildings", () => {
    const rows = 6, cols = 6;
    const map = Array.from({ length: rows }, () => Array(cols).fill(null));
    const initialBuildings = [makeEntity(1, 1), makeEntity(4, 4), makeEntity(2, 4)];
    // place a few filled cells but leave many empty
    map[0][0] = "X";
    map[5][5] = "X";
    const coord = getRandomEmptyCell(initialBuildings, map);
    expect(coord).not.toBeNull();
    const [x, y] = coord;
    expect(isAdjacentToBuilding(x, y, initialBuildings)).toBe(false);
    expect(map[x][y]).toBeNull();
  });
});


// new tests for getRandomEmptyArea
describe("getRandomEmptyArea", () => {
  function makeEntity(x, y) {
    return {
      getX: () => x,
      getY: () => y,
    };
  }

  test("returns a rectangular area of requested width x height within bounds and empty", () => {
    const rows = 6, cols = 6;
    const map = Array.from({ length: rows }, () => Array(cols).fill(null));
    const initialBuildings = [makeEntity(0, 0)]; // far from center
    const width = 2, height = 3;
    const coords = getRandomEmptyArea(width, height, initialBuildings, map);
    expect(coords).not.toBeNull();
    expect(coords).toHaveLength(width * height);

    const xs = Array.from(new Set(coords.map(c => c[0]))).sort((a,b)=>a-b);
    const ys = Array.from(new Set(coords.map(c => c[1]))).sort((a,b)=>a-b);
    // ensure we have exactly height distinct rows and width distinct cols
    expect(xs.length).toBe(height);
    expect(ys.length).toBe(width);

    // ensure coords are contiguous rectangle
    expect(xs[xs.length - 1] - xs[0]).toBe(height - 1);
    expect(ys[ys.length - 1] - ys[0]).toBe(width - 1);

    // all coords within bounds and empty in map
    for (const [x, y] of coords) {
      expect(x).toBeGreaterThanOrEqual(0);
      expect(x).toBeLessThan(rows);
      expect(y).toBeGreaterThanOrEqual(0);
      expect(y).toBeLessThan(cols);
      expect(map[x][y]).toBeNull();
      expect(isAdjacentToBuilding(x, y, initialBuildings)).toBe(false);
    }
  });

  test("returns null for invalid or empty map input", () => {
    expect(getRandomEmptyArea(2, 2, [], null)).toBeNull();
    expect(getRandomEmptyArea(2, 2, [], [])).toBeNull();
  });

  test("returns null when no suitable empty area exists (map filled)", () => {
    const map = Array.from({ length: 3 }, () => Array(3).fill("filled"));
    const initialBuildings = [makeEntity(1, 1)];
    expect(getRandomEmptyArea(2, 2, initialBuildings, map)).toBeNull();
  });

  test("ensures returned area cells are not adjacent to any initial buildings", () => {
    const rows = 6, cols = 6;
    const map = Array.from({ length: rows }, () => Array(cols).fill(null));
    const initialBuildings = [makeEntity(2, 2)];
    const coords = getRandomEmptyArea(2, 2, initialBuildings, map);
    expect(coords).not.toBeNull();
    for (const [x, y] of coords) {
      expect(isAdjacentToBuilding(x, y, initialBuildings)).toBe(false);
      expect(map[x][y]).toBeNull();
    }
  });
});

describe("placeRandomFeaturesOnMap (using exported helper)", () => {
  function makeEntity(x, y) {
    return {
      getX: () => x,
      getY: () => y,
    };
  }

  test("places requested number of features when enough empty cells exist", () => {
    const rows = 5, cols = 5;
    const map = Array.from({ length: rows }, () => Array(cols).fill(null));
    const initialBuildings = [];
    placeRandomFeaturesOnMap("Forest", 4, initialBuildings, map);

    let placed = 0;
    for (let x = 0; x < rows; x++) {
      for (let y = 0; y < cols; y++) {
        if (map[x][y] === "Forest") placed++;
      }
    }
    expect(placed).toBe(4);
  });

  test("throws when no empty cell is available (current implementation destructures result)", () => {
    const map = Array.from({ length: 3 }, () => Array(3).fill("filled"));
    const initialBuildings = [];
    expect(() => placeRandomFeaturesOnMap("Farm", 5, initialBuildings, map)).toThrow();
  });

  test("does not place features adjacent to initial buildings", () => {
    const rows = 6, cols = 6;
    const map = Array.from({ length: rows }, () => Array(cols).fill(null));
    const initialBuildings = [makeEntity(2, 2), makeEntity(4, 4)];
    placeRandomFeaturesOnMap("Mine", 6, initialBuildings, map);

    for (let x = 0; x < rows; x++) {
      for (let y = 0; y < cols; y++) {
        if (map[x][y] === "Mine") {
          expect(isAdjacentToBuilding(x, y, initialBuildings)).toBe(false);
        }
      }
    }
  });
});