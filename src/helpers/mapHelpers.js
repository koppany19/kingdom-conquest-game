export function isAdjacentToBuilding(x, y, buildings) {
  return buildings.some(b => {
    return (
        Math.abs(b.getX() - x) <= 1 && Math.abs(b.getY() - y) <= 1
    );
  });
}

// new helper: pick a random empty cell within the provided _map,
// avoiding cells that are non-null or adjacent to any of initialBuildings
export function getRandomEmptyCell(initialBuildings, _map) {
  if (!Array.isArray(_map) || _map.length === 0) return null;
  const maxRows = _map.length;
  const maxCols = _map[0].length;
  let x, y, tries = 0;
  do {
    x = Math.floor(Math.random() * maxRows);
    y = Math.floor(Math.random() * maxCols);
    tries++;
    if (tries > 1000) return null;
  } while (_map[x][y] !== null || isAdjacentToBuilding(x, y, initialBuildings));
  return [x, y];
}

// new helper: find a random rectangular area of given width/height that is empty
// and not adjacent to any of the provided initialBuildings. Returns an array of coords or null.
export function getRandomEmptyArea(width, height, initialBuildings, _map) {
  if (!Array.isArray(_map) || _map.length === 0) return null;
  const maxRows = _map.length;
  const maxCols = _map[0].length;
  let tries = 0;
  while (tries < 1000) {
    const x = Math.floor(Math.random() * (maxRows - height + 1));
    const y = Math.floor(Math.random() * (maxCols - width + 1));
    let areaIsEmpty = true;
    let areaIsNotAdjacent = true;
    const coords = [];
    for (let dx = 0; dx < height; dx++) {
      for (let dy = 0; dy < width; dy++) {
        if (_map[x + dx][y + dy] !== null) {
          areaIsEmpty = false;
        }
        coords.push([x + dx, y + dy]);
      }
    }
    for (const [cx, cy] of coords) {
      if (isAdjacentToBuilding(cx, cy, initialBuildings)) {
        areaIsNotAdjacent = false;
        break;
      }
    }
    if (areaIsEmpty && areaIsNotAdjacent) {
      return coords;
    }
    tries++;
  }
  return null;
}

export function placeRandomFeaturesOnMap(featureType, count, initialBuildings, _map) {
  for (let i = 0; i < count; i++) {
    const [x, y] = getRandomEmptyCell(initialBuildings, _map);
    _map[x][y] = featureType;
  }
}

export function getCharacterCountAtCell(characters, x, y) {
  if (!Array.isArray(characters) || characters.length === 0) {
    return 0;
  }

  return characters.reduce((count, character) => {
    if (
        typeof character?.getX === "function" &&
        typeof character?.getY === "function" &&
        character.getX() === x &&
        character.getY() === y
    ) {
      return count + 1;
    }
    return count;
  }, 0);
}

// hegy, mocsar akadaly
function isCellValid(x, y, map, initialBuildings, placedCoords) {
  const maxRows = map.length;
  const maxCols = map[0].length;

  if (x < 0 || x >= maxRows || y < 0 || y >= maxCols) return false;
  if (map[x][y] !== null) return false;

  if (isAdjacentToBuilding(x, y, initialBuildings)) return false;

  return !placedCoords.some(([px, py]) => px === x && py === y);
}


export function placeRandomLineFeature(featureType, length, initialBuildings, _map) {
  if (!_map || _map.length === 0 || length <= 0) return false;

  const directions = [
    [1, 0], [-1, 0], [0, 1], [0, -1]
  ];

  let tries = 0;
  while (tries < 1000) {
    let path = [];

    let startCell = getRandomEmptyCell(initialBuildings, _map);
    if (!startCell) { tries++; continue; }

    path.push(startCell);
    let [currentX, currentY] = startCell;

    for (let i = 1; i < length; i++) {
      const shuffledDirs = directions.sort(() => 0.5 - Math.random());
      let foundNext = false;

      for (const [dx, dy] of shuffledDirs) {
        const nextX = currentX + dx;
        const nextY = currentY + dy;

        if (isCellValid(nextX, nextY, _map, initialBuildings, path)) {
          path.push([nextX, nextY]);
          currentX = nextX;
          currentY = nextY;
          foundNext = true;
          break;
        }
      }
      if (!foundNext) {
        path = [];
        break;
      }
    }
    if (path.length === length) {
      path.forEach(([x, y]) => {
        _map[x][y] = featureType;
      });
      return true;
    }

    tries++;


  }
  return false;
}
