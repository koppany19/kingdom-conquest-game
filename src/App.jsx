import { Fragment, useEffect, useMemo, useState } from "react";
import "./App.css";
import Lumberjack from "./entities/unit/workers/Lumberjack/Lumberjack";
import Miner from "./entities/unit/workers/Miner/Miner";
import Peasant from "./entities/unit/workers/Peasant/Peasant";
import { getCharacterCountAtCell, getRandomEmptyCell, getRandomEmptyArea, placeRandomFeaturesOnMap, placeRandomLineFeature } from "./helpers/mapHelpers";
import { getRandomInt } from "./helpers/other";
import { StyledButton, StyledCell, StyledCharacter, StyledBuilding, StyledMapContainer, StyledRow, PlayerPanel } from "./components";
import Barrack from "./entities/buildings/Barracks/Barrack";
import MainBuilding from "./entities/buildings/MainBuilding/MainBuilding";
import ResourceSite from "./entities/buildings/ResourceSite/ResourceSite";
import Farm from "./entities/buildings/ResourceSite/Farm/Farm";
import GoldMine from "./entities/buildings/ResourceSite/Goldmine/GoldMine";
import Forest from "./entities/buildings/ResourceSite/Forest/Forest";
import Armored from "./entities/unit/Soldiers/Armored/Armored";
import Dragon from "./entities/unit/Soldiers/Dragon/Dragon";
import Knight from "./entities/unit/Soldiers/Knight/Knight";
import Pitchforkman from "./entities/unit/Soldiers/PitchForkman/Pitchforkman";
import Unit from "./entities/unit/Unit";
import { getInitialPlayer } from "./helpers/getInitialPlayer";
// clean code -Koppany
import { BUILD_COSTS, BUILDABLE_ITEMS } from "./helpers/costs.js";
import { buildBarrack, buildResourceSite } from "./helpers/BuildingService.js";
import { MAP_OBSTACLES} from "./helpers/obstacles.js";
// clean code vege

export const HORIZONTAL_CELL_NUMBER = 16;
export const VERTICAL_CELL_NUMBER = 9;


const WORKER_FACTORIES = {
  miner:     (x, y, owner) => new Miner(x, y, owner),
  lumberjack:(x, y, owner) => new Lumberjack(x, y, owner),
  peasant:   (x, y, owner) => new Peasant(x, y, owner),
};
const SOLDIER_COST = {
  pitchforkman: { wheat: 10, gold: 0 },   // Vasvillás
  armored:      { wheat: 15, gold: 5 },   // Páncélos
  knight:       { wheat: 25, gold: 10 },  // Lovag
  dragon:       { wheat: 30, gold: 15 },  // Sárkány
};
const SOLDIER_FACTORIES = {
  pitchforkman: (x, y, owner) => new Pitchforkman(x, y, owner),
  armored:      (x, y, owner) => new Armored(x, y, owner),
  knight:       (x, y, owner) => new Knight(x, y, owner),
  dragon:       (x, y, owner) => new Dragon(x, y, owner),
};

function App() {
  const [gameMap, setGameMap] = useState(Array.from({ length: VERTICAL_CELL_NUMBER }, () => Array(HORIZONTAL_CELL_NUMBER).fill(null)));
  const [playerA, setPlayerA] = useState(getInitialPlayer("A"));
  const [playerB, setPlayerB] = useState(getInitialPlayer("B"));

  // A "currentPlayer" külön state helyett csak az azonosítót ('A' vagy 'B') tároljuk
  const [activePlayerId, setActivePlayerId] = useState("A");
  // A "currentPlayer" ezentúl egy származtatott változó, ami mindig a friss adatot mutatja
  const currentPlayer = activePlayerId === "A" ? playerA : playerB;

  const [currentActionPoints, setCurrentActionPoints] = useState(3);
  const [selectedBuilding, setSelectedBuilding] = useState(null);
  const [selectedCell, setSelectedCell] = useState(null);
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [selectedAction, setSelectedAction] = useState("move");
  const [hoveredEntity, setHoveredEntity] = useState(null);

  useEffect(() => {
    const handleTabSwitch = (e) => {
      if (e.key !== "Tab") return;
      e.preventDefault();
      setSelectedAction((prev) => {
        if (prev === "move" && selectedCharacter) return "attack";
        return "move";
      });
    };
    window.addEventListener("keydown", handleTabSwitch);
    return () => window.removeEventListener("keydown", handleTabSwitch);
  }, [selectedCharacter]);

  useEffect(() => {
    if (currentActionPoints <= 0) {
      if (activePlayerId === "A") {
        setPlayerB(prev => {
          const updated = { ...prev };
          const resources = updated.buildings.filter(b => b instanceof ResourceSite);
          resources.forEach(b => {
            if (b instanceof Farm) updated.wheat += 30;
            else if (b instanceof GoldMine) updated.gold += 15;
            else if (b instanceof Forest) updated.wood += 20;
          });
          return updated;
        });
        setActivePlayerId("B");

      } else {
        setPlayerA(prev => {
          const updated = { ...prev };
          const resources = updated.buildings.filter(b => b instanceof ResourceSite);
          resources.forEach(b => {
            if (b instanceof Farm) updated.wheat += 30;
            else if (b instanceof GoldMine) updated.gold += 15;
            else if (b instanceof Forest) updated.wood += 20;
          });
          return updated;
        });
        setActivePlayerId("A");
      }
      setCurrentActionPoints(3);
      setSelectedCharacter(null);
      setSelectedBuilding(null);
      setSelectedCell(null);
    }
  }, [currentActionPoints, activePlayerId]);

  function inicialiseGame() {
    const _gameMap = Array.from({ length: VERTICAL_CELL_NUMBER }, () => Array(HORIZONTAL_CELL_NUMBER).fill(null));
    const playerA = getInitialPlayer("A");
    const playerB = getInitialPlayer("B");

    setPlayerA(playerA);
    setPlayerB(playerB);
    setActivePlayerId("A");
    setCurrentActionPoints(3);
    setSelectedCell(null);
    setSelectedCharacter(null);
    setSelectedBuilding(null);
    setHoveredEntity(null);

    const initialBuildings = [...playerA.buildings, ...playerB.buildings];

    getRandomEmptyArea(getRandomInt(2, 5), getRandomInt(2, 5), initialBuildings, _gameMap)?.forEach(([x, y]) => {
      _gameMap[x][y] = "Lake";
    });

    placeRandomFeaturesOnMap("Barrack", 4, initialBuildings, _gameMap);
    placeRandomFeaturesOnMap("Farm", 4, initialBuildings, _gameMap);
    placeRandomFeaturesOnMap("Mine", 4, initialBuildings, _gameMap);
    placeRandomFeaturesOnMap("Forest", 4, initialBuildings, _gameMap);
    setGameMap(_gameMap);

    placeRandomLineFeature('Rock', getRandomInt(7, 9), initialBuildings, _gameMap);
    placeRandomLineFeature('Swamp', getRandomInt(3, 4), initialBuildings, _gameMap);

  }

  useEffect(() => {
    inicialiseGame();
  }, []);

  useEffect(() => {
    const otherPlayer = activePlayerId === "A" ? playerB : playerA;
    if (!otherPlayer.buildings.find(b => b instanceof MainBuilding)) {
      alert(`Játék vége! A győztes: Player ${activePlayerId}`);
      inicialiseGame();
    }
  }, [currentActionPoints]);

  function applyBuildResult(result) {
    const mySetter = activePlayerId === "A" ? setPlayerA : setPlayerB;
    mySetter(() => result.newPlayerState);
    alert(`${result.newBuilding.constructor.name} sikeresen felépült!`);
    setSelectedCell(null);
    setCurrentActionPoints(result.newAP);
  }

  const handleBuildSelection = (buildingKey) => {
    if (!selectedCell) return;
    if (!canBuildHere(...selectedCell)) return;

    const [x, y] = selectedCell;
    const costData = BUILD_COSTS[buildingKey];
    if (!costData)
    {
      alert("Ismeretlen épület.");
      setSelectedCell(null); return;
    }

    const targetCellType = gameMap[x]?.[y];
    if (['Farm', 'Forest', 'Goldmine', 'Barrack'].includes(buildingKey)) {
      if (targetCellType !== costData.entityName) {
        alert(`Erre a mezőre (${targetCellType || 'üres'}) csak ${targetCellType || 'semmit'} lehet építeni, nem ${costData.entityName}-t.`);
        setSelectedCell(null); return;
      }
    }

    try {
      let result;
      if (buildingKey === 'Barrack')
      {
        result = buildBarrack(currentPlayer, x, y, currentActionPoints);
      }
      else if (BUILDABLE_ITEMS.includes(buildingKey))
      {
        result = buildResourceSite(currentPlayer, buildingKey, x, y, currentActionPoints);
      }
      else {
        alert("Ismeretlen épülettípus a feldolgozásban.");
        setSelectedCell(null);
        return;
      }
      applyBuildResult(result);

    } catch (error) {
      alert(`Építés sikertelen: ${error.message}`);
      setSelectedCell(null);
    }
  };


  function areAdjacent(ax, ay, bx, by) {
    // Engedjük az azonos cellát és a 4-irányú szomszédságot
    return Math.max(Math.abs(ax - bx), Math.abs(ay - by)) <= 1;
  }

  function getOwnerLabel(entity) {
    if (playerA.characters.includes(entity) || playerA.buildings.includes(entity)) {
      return "Player A";
    }
    if (playerB.characters.includes(entity) || playerB.buildings.includes(entity)) {
      return "Player B";
    }
    return entity.owner ? `Player ${entity.owner}` : "Neutral";
  }

  function getEntityStats(entity) {
    const typeName = entity.constructor?.name || entity.entityType || "Ismeretlen";
    const maxHealth = typeof entity.maxHealth === "number" ? entity.maxHealth : undefined;
    const currentHealth = typeof entity.health === "number"
      ? entity.health
      : (typeof maxHealth === "number" ? maxHealth : "—");

    return {
      type: typeName,
      name: entity.name || typeName,
      attack: typeof entity.attack === "number" ? entity.attack : undefined,
      defense: typeof entity.defense === "number" ? entity.defense : undefined,
      movement: typeof entity.movement === "number" ? entity.movement : undefined,
      health: currentHealth,
      maxHealth,
    };
  }

  function renderEntityOverlay(entity) {
    const owner = getOwnerLabel(entity);
    const { name, type, attack, defense, movement, health, maxHealth } = getEntityStats(entity);
    const showCombatStats = attack !== undefined || defense !== undefined || movement !== undefined;

    return (
      <div className="entity-hover-card">
        <div className="entity-hover-header">
          <span className="entity-hover-name">{name}</span>
          <span className="entity-hover-owner">{owner}</span>
        </div>
        <div className="entity-hover-row"><span>Type:</span><span>{type}</span></div>
        <div className="entity-hover-row">
          <span>Health:</span>
          <span>{maxHealth ? `${health} / ${maxHealth}` : health}</span>
        </div>
        {showCombatStats && (
          <div className="entity-hover-stats">
            <span>ATK {attack ?? "—"}</span>
            <span>DEF {defense ?? "—"}</span>
            <span>MOVE {movement ?? "—"}</span>
          </div>
        )}
      </div>
    );
  }
  function getCombatProfile(entity) { 
    if (entity instanceof Unit) {
      return { attack: entity.attack, defense: entity.defense };
    }

    if (entity instanceof MainBuilding || entity instanceof Barrack) {
      return { attack: 0, defense: 4 };
    }

    if (entity instanceof Farm || entity instanceof GoldMine || entity instanceof Forest) {
      return { attack: 0, defense: 2 };
    }

    // otherwise the default:
    return { attack: 1, defense: 1 };
  }

  function performAttack(attacker, target) {
    if (!attacker || !target) return;

    if (currentActionPoints < 1) {
      alert("Nincs elég action point a támadáshoz.");
      return;
    }

    const ax = attacker.getX();
    const ay = attacker.getY();
    const tx = target.getX();
    const ty = target.getY();

    if (!areAdjacent(ax, ay, tx, ty)) {
      alert("Csak szomszédos mezőt tudsz megtámadni.");
      return;
    }

    const attackerStats = getCombatProfile(attacker);
    const targetStats = getCombatProfile(target);

    // Egyszerű sebzésszámítás: támadás - védekezés fele, minimum 1
    const rawDamage = attackerStats.attack;
    const mitigated = targetStats.defense * 0.5;
    const damage = Math.max(1, Math.round(rawDamage - mitigated));

    // Ha még nincs health mező az objektumon, inicializáljuk a saját max értékére (ha ismert), különben 30
    if (typeof target.health !== "number") {
      const inferredMax = typeof target.maxHealth === "number"
        ? target.maxHealth
        : 30;
      target.health = inferredMax;
    }

    target.health -= damage;

    alert(
      `Támadás! Sebzés: ${damage}. A célpont életereje: ${Math.max(
        0,
        target.health
      )}.`
    );

    // Megállapítjuk, ki az ellenfél (A vagy B), és melyik state-ben kell módosítani
    const targetBelongsToA =
      playerA.characters.includes(target) || playerA.buildings.includes(target);

    const enemySetter = targetBelongsToA ? setPlayerA : setPlayerB;

    if (target.health <= 0) {
      // Ellenség gyengítése: teljesen eltávolítjuk az egységet/épületet
      enemySetter((prev) => ({
        ...prev,
        characters: prev.characters.filter((c) => c !== target),
        buildings: prev.buildings.filter((b) => b !== target),
      }));
      alert("A célpont megsemmisült!");
    } else {
      // Csak életerő változott, kényszerítünk egy új render-t
      enemySetter((prev) => ({
        ...prev,
        characters: [...prev.characters],
        buildings: [...prev.buildings],
      }));
    }

    // Action point levonása támadásért
    setCurrentActionPoints((prev) => prev - 1);
  }



  function characterClicked(character) {
    const isOwn = currentPlayer.characters.includes(character);

    if (selectedAction === "attack" && selectedCharacter && !isOwn) {
      performAttack(selectedCharacter, character);
      return;
    }

    if (!isOwn) return;

    if (!currentPlayer.characters.includes(character)) return;

    if (selectedCharacter === character) {
      setSelectedCharacter(null);
      return;
    }

    setSelectedCharacter(character);
    setSelectedCell(null);
    setSelectedBuilding(null);
    setSelectedAction("move");
  }

  function buildingClicked(building) {
    const isOwn = currentPlayer.buildings.includes(building);

    // Ha támadás módban vagyunk és ellenséges épületre kattintottunk:
    if (selectedAction === "attack" && selectedCharacter && !isOwn) {
      performAttack(selectedCharacter, building);
      return;
    }

    // Különben normál kijelölés
    setSelectedCharacter(null);
    setSelectedAction("move");
    setSelectedBuilding({
      ref: building,
      kind: building instanceof MainBuilding
        ? "main"
        : building instanceof Barrack
        ? "barracks"
        : "other",
    });
  }


  function getCell(rowIndex, colIndex) {
    const buildings = [...playerA.buildings, ...playerB.buildings];
    const characters = [...playerA.characters, ...playerB.characters];
    const cell = gameMap[rowIndex][colIndex];

    const building = buildings.find((item) => item.getX() === rowIndex && item.getY() === colIndex);
    const cellCharacters = characters.filter((item) => item.getX() === rowIndex && item.getY() === colIndex);
    return (
        <StyledCell key={`${rowIndex}-${colIndex}`} type={cell} onClick={() => cellClicked(rowIndex, colIndex)} isMoveOption={cellOptionsToMoveTo.some(([mx, my]) => mx === rowIndex && my === colIndex)}>
          {building && (
              <>
                {hoveredEntity === building && renderEntityOverlay(building)}
                <StyledBuilding
                  onClick={() => buildingClicked(building)}
                  onMouseEnter={() => setHoveredEntity(building)}
                  onMouseLeave={() => setHoveredEntity(null)}
                  type={building.constructor.name}
                  owner={building.owner}
                >
                  {building.constructor.name.charAt(0)}
                </StyledBuilding>
              </>
          )}

          {cellCharacters.map((char, index) => (
              <Fragment key={index}>
                {hoveredEntity === char && renderEntityOverlay(char)}
                <StyledCharacter
                  onClick={() => characterClicked(char)}
                  onMouseEnter={() => setHoveredEntity(char)}
                  onMouseLeave={() => setHoveredEntity(null)}
                  char={char}
                  index={index}
                  selected={selectedCharacter === char}
                  teamColor={playerA.characters.includes(char) ? 'blue' : 'red'}
                >
                  {char.constructor.name.charAt(0)}
                </StyledCharacter>
              </Fragment>
          ))}
        </StyledCell>
    );
  }

  function findAdjacentFreeCell([bx, by]) {
    const dirs = [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]];
    const allCharacters = [...playerA.characters, ...playerB.characters];
    let foundGreenCell = false;

    for (const [dx, dy] of dirs) {
      const x = bx + dx;
      const y = by + dy;

      if (x < 0 || x >= VERTICAL_CELL_NUMBER || y < 0 || y >= HORIZONTAL_CELL_NUMBER) continue;

      const cellType = getTypeOfCell(x, y);
      if (cellType !== null) continue;

      foundGreenCell = true;
      const currentCount = getCharacterCountAtCell(allCharacters, x, y);
      if (currentCount < 3) {
        return [x, y];
      }
    }

    if (foundGreenCell) {
      alert("All surrounding areas are full.");
    } else {
      alert("No adjacent green cell is available.");
    }
    return null;
  }

  function createWorkerAtMain(kind) {
    const mains = currentPlayer.buildings.filter(b => b instanceof MainBuilding);
    if (mains.length === 0) return alert("You don't have a main building!");
    if ((currentPlayer.wheat ?? 0) < 15) return alert('Not enough wheat (15).');

    const spawn = findAdjacentFreeCell([mains[0].getX(), mains[0].getY()]);

    if (!spawn) return;

    const [sx, sy] = spawn;
    const make = WORKER_FACTORIES[kind];
    if (!make) return alert('Unknown worker type.');

    const worker = make(sx, sy);

    const apply = (p) => ({
      ...p,
      wheat: (p.wheat ?? 0) - 15,
      characters: [...p.characters, worker],
    });
    if (activePlayerId === "A") {
      const np = apply(playerA);
      setPlayerA(np);
    } else {
      const np = apply(playerB);
      setPlayerB(np);
    }
  }

  function createSoldierAtBarracks(kind) {
    if (!selectedBuilding?.ref || !(selectedBuilding.ref instanceof Barrack) ||
        !currentPlayer.buildings.includes(selectedBuilding.ref)) {
      alert("First select the Barrack");
      return;
    }

    const cost = SOLDIER_COST[kind];
    const make = SOLDIER_FACTORIES[kind];
    if (!cost || !make) {
      alert("Unknown unit type.");
      return;
    }

    if ((currentPlayer.wheat ?? 0) < cost.wheat || (currentPlayer.gold ?? 0) < cost.gold) {
      alert(`Not enough resource. Needed: ${cost.wheat} wheet, ${cost.gold} gold.`);
      return;
    }

    const bx = selectedBuilding.ref.getX();
    const by = selectedBuilding.ref.getY();
    const spawn = findAdjacentFreeCell([bx, by]);
    if (!spawn) {
      return;
    }
    const [sx, sy] = spawn;

    const unit = make(sx, sy);

    const apply = (p) => ({
      ...p,
      wheat: (p.wheat ?? 0) - cost.wheat,
      gold:  (p.gold  ?? 0) - cost.gold,
      characters: [...p.characters, unit],
    });

    if (activePlayerId === "A") {
      const np = apply(playerA);
      setPlayerA(np);
    } else {
      const np = apply(playerB);
      setPlayerB(np);
    }
  }

  function getTypeOfCell(x, y) {
    const allBuildings = [...playerA.buildings, ...playerB.buildings];
    const building = allBuildings.find(b => b.getX() === x && b.getY() === y);
    if (building) return building.constructor.name;

    return gameMap[x]?.[y] || null;
  }

  function canBuildHere(x, y) {
    const allBuildings = [...playerA.buildings, ...playerB.buildings];
    const building = allBuildings.find(b => b.getX() === x && b.getY() === y);

    const possibleBuildings = BUILDABLE_ITEMS.filter(item => {
      const clickedCellType = getTypeOfCell(x, y);
      return clickedCellType == item;
    })

    return !building && possibleBuildings.length > 0;
  }

  const cellOptionsToMoveTo = useMemo(() => {
    if (!selectedCharacter) return [];
    const res = [];
    const charX = selectedCharacter.getX();
    const charY = selectedCharacter.getY();
    const move = selectedCharacter.movement;

    const allowLake = selectedCharacter instanceof Dragon;
    const allBuildings = [...playerA.buildings, ...playerB.buildings];


    for (let dx = -move; dx <= move; dx++) {
      for (let dy = -move; dy <= move; dy++) {
        const dist = Math.abs(dx) + Math.abs(dy);
        if (dist <= move) {
          const nx = charX + dx;
          const ny = charY + dy;
          if (nx >= 0 && nx < VERTICAL_CELL_NUMBER && ny >= 0 && ny < HORIZONTAL_CELL_NUMBER) {
            const cellType = gameMap[nx]?.[ny];

            const otherPlayer = activePlayerId === "A" ? playerB : playerA;
            const occupiedByOtherPlayerCharacter = otherPlayer.characters.some(c => c.getX() === nx && c.getY() === ny);
            const numberOfcurrentPlayerOwnsCharacterHere = currentPlayer.characters.filter(c => c.getX() === nx && c.getY() === ny).length;
            if (numberOfcurrentPlayerOwnsCharacterHere == 3 || occupiedByOtherPlayerCharacter) continue;

            const occupiedByBuilding = allBuildings.some(b => b.getX() === nx && b.getY() === ny);
            if (occupiedByBuilding) continue;

            // obstacle2
            const isObstacle = MAP_OBSTACLES.includes(cellType);
            const isLake = cellType === "Lake";

            const canPassObstacle = isObstacle && (selectedCharacter instanceof Dragon);
            if (cellType === null || (isLake && allowLake) || canPassObstacle) {
              res.push([nx, ny]);
            }
          }
        }
      }
    }
    return res;
  }, [selectedCharacter, gameMap, playerA.buildings, playerB.buildings, selectedCharacter?.getX(), selectedCharacter?.getY()]);


  function cellClicked(x, y) {
    if (selectedCharacter) {
      if (selectedCharacter.getX() === x && selectedCharacter.getY() === y) return;
      const canMoveHere = cellOptionsToMoveTo.some(([mx, my]) => mx === x && my === y);
      if (canMoveHere) {
        selectedCharacter.move(x, y);
        setCurrentActionPoints(prev => prev - 1);
      }
    } else {
      setSelectedCell([x, y]);
    }
  }

  return (
      <div className="game-container">
        <div className="header">
          <StyledButton onClick={inicialiseGame}>NEW GAME</StyledButton>
          <div>Current Player: {activePlayerId === "A" ? "Player A" : "Player B"}</div>
          <div style={{ fontSize: "18px" }}>
            <span style={{ fontWeight: 700 }}>{currentActionPoints}</span> action point
            {currentActionPoints > 1 ? "s" : ""} left
          </div>
          {/* --- ÚJ: akció mód választó --- */}
          <div style={{ marginLeft: "16px" }}>
            <button
              onClick={() => setSelectedAction("move")}
              style={{
                padding: "6px 10px",
                marginRight: "6px",
                fontWeight: selectedAction === "move" ? 700 : 400,
              }}
            >
              Mozgás mód
            </button>
            <button
              onClick={() => setSelectedAction("attack")}
              disabled={!selectedCharacter}
              style={{
                padding: "6px 10px",
                fontWeight: selectedAction === "attack" ? 700 : 400,
              }}
            >
              Támadás mód
            </button>
          </div>
        </div>
        <div className="main-content">
          <PlayerPanel label="Player A" player={playerA} />
          <StyledMapContainer>
            {gameMap.map((row, rowIndex) => (
                <StyledRow key={rowIndex}>{row.map((cell, colIndex) => getCell(rowIndex, colIndex))}</StyledRow>
            ))}
          </StyledMapContainer>
          <PlayerPanel label="Player B" player={playerB} />
        </div>

        <div className="footer">
          { selectedCell && canBuildHere(...selectedCell) && (

              <div className="build-menu">
                <h3>Építhető elemek a(z) ({selectedCell[0]}, {selectedCell[1]}) pozícióra:</h3>
                {/* milyen cellára van klikkelve, ez a selectedCell, filter kell a BUILDABLE_ITEMS */}
                <div>
                  {BUILDABLE_ITEMS
                    .filter(item => {
                      const clickedCellType = getTypeOfCell(...selectedCell);
                      return clickedCellType == item;
                    })
                    .map(item => (
                      <button key={item} onClick={() => handleBuildSelection(item)}>
                        Épít: {item}
                      </button>
                  ))}
                  <button onClick={() => setSelectedCell(null)} style={{backgroundColor: '#f44336'}}> Mégsem </button>
                </div>
              </div>
          )}


          <div style={{ padding: '8px', marginTop: '12px', background: '#222', color: '#eee', borderRadius: 8 }}>
            { selectedBuilding
                && selectedBuilding?.ref instanceof MainBuilding
                && currentPlayer.buildings.includes(selectedBuilding.ref)
                && (
                    <>
                      Main Building you can create:
                      {
                        ['miner', 'lumberjack', 'peasant'].map((kind) => (
                            <button
                              onClick={() => createWorkerAtMain(kind)}
                              style={{ padding: '8px 12px', borderRadius: 6, border: 'none', cursor: 'pointer' }}
                          >
                            New {kind.charAt(0).toUpperCase() + kind.slice(1)}
                          </button>
                        ))
                      }
                    </>
                )}
          </div>



          <div style={{ padding: '8px', marginTop: '12px', background: '#222', color: '#eee', borderRadius: 8 }}>
            {/* 'currentPlayer' itt is jó, mert a származtatott, friss adatot használja */}
            { selectedBuilding?.ref instanceof Barrack
                && currentPlayer.buildings.includes(selectedBuilding.ref)
                && (
                    <>
                      <div style={{ marginBottom: 8, fontWeight: 'bold' }}>Barracks – egységek kiképzése</div>

                      <button
                          onClick={() => createSoldierAtBarracks('pitchforkman')}
                          disabled={ (currentPlayer.wheat ?? 0) < 10 || (currentPlayer.gold ?? 0) < 0 }
                          style={{ padding: '8px 12px', borderRadius: 6, border: 'none', cursor: 'pointer', marginRight: 8 }}
                      >
                        Vasvillás (10 búza, 0 arany)
                      </button>

                      <button
                          onClick={() => createSoldierAtBarracks('armored')}
                          disabled={ (currentPlayer.wheat ?? 0) < 15 || (currentPlayer.gold ?? 0) < 5 }
                          style={{ padding: '8px 12px', borderRadius: 6, border: 'none', cursor: 'pointer', marginRight: 8 }}
                      >
                        Páncélos (15 búza, 5 arany)
                      </button>

                      <button
                          onClick={() => createSoldierAtBarracks('knight')}
                          disabled={ (currentPlayer.wheat ?? 0) < 25 || (currentPlayer.gold ?? 0) < 10 }
                          style={{ padding: '8px 12px', borderRadius: 6, border: 'none', cursor: 'pointer', marginRight: 8 }}
                      >
                        Lovag (25 búza, 10 arany)
                      </button>

                      <button
                          onClick={() => createSoldierAtBarracks('dragon')}
                          disabled={ (currentPlayer.wheat ?? 0) < 30 || (currentPlayer.gold ?? 0) < 15 }
                          style={{ padding: '8px 12px', borderRadius: 6, border: 'none', cursor: 'pointer' }}
                      >
                        Sárkány (30 búza, 15 arany)
                      </button>
                    </>
                )
            }
          </div>
        </div>
      </div>
  );
}

export default App;
