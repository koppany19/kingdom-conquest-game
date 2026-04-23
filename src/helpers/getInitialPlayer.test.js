import getInitialPlayer from "./getInitialPlayer.js";
import Miner from "../entities/unit/workers/Miner/Miner.js";
import Peasant from "../entities/unit/workers/Peasant/Peasant.js";
import Lumberjack from "../entities/unit/workers/Lumberjack/Lumberjack.js";
import MainBuilding from "../entities/buildings/MainBuilding/MainBuilding.js";

test("getInitialPlayer returns expected structure for player A", () => {
  const p = getInitialPlayer("A");
  expect(p).toHaveProperty("characters");
  expect(Array.isArray(p.characters)).toBe(true);
  expect(p.characters).toHaveLength(3);

  expect(p).toHaveProperty("buildings");
  expect(Array.isArray(p.buildings)).toBe(true);
  expect(p.buildings).toHaveLength(1);

  expect(p).toHaveProperty("wheat", 0);
  expect(p).toHaveProperty("wood", 0);
  expect(p).toHaveProperty("gold", 0);
});

test("getInitialPlayer with no argument behaves like player A (structure and resources)", () => {
  const pDefault = getInitialPlayer();
  const pA = getInitialPlayer("A");

  expect(Array.isArray(pDefault.characters)).toBe(true);
  expect(Array.isArray(pDefault.buildings)).toBe(true);
  expect(pDefault.characters).toHaveLength(pA.characters.length);
  expect(pDefault.buildings).toHaveLength(pA.buildings.length);

  expect(pDefault.wheat).toBe(0);
  expect(pDefault.wood).toBe(0);
  expect(pDefault.gold).toBe(0);
});

test("getInitialPlayer accepts lowercase playerID", () => {
  const pLowerB = getInitialPlayer("B");
  expect(Array.isArray(pLowerB.characters)).toBe(true);
  expect(Array.isArray(pLowerB.buildings)).toBe(true);
  expect(pLowerB.characters).toHaveLength(3);
  expect(pLowerB.buildings).toHaveLength(1);
  expect(pLowerB.wheat).toBe(0);
  expect(pLowerB.wood).toBe(0);
  expect(pLowerB.gold).toBe(0);
});

test("getInitialPlayer creates expected entity instances in order", () => {
  const p = getInitialPlayer("A");
  expect(p.characters[0]).toBeInstanceOf(Miner);
  expect(p.characters[1]).toBeInstanceOf(Peasant);
  expect(p.characters[2]).toBeInstanceOf(Lumberjack);
  expect(p.buildings[0]).toBeInstanceOf(MainBuilding);
});

test("main building position is correct for players A and B", () => {
  const pA = getInitialPlayer("A");
  const mainA = pA.buildings[0];
  expect(mainA).toBeInstanceOf(MainBuilding);
  expect(mainA).toHaveProperty("x", 6);
  expect(mainA).toHaveProperty("y", 1);

  const pB = getInitialPlayer("B");
  const mainB = pB.buildings[0];
  expect(mainB).toBeInstanceOf(MainBuilding);
  expect(mainB).toHaveProperty("x", 1);
  expect(mainB).toHaveProperty("y", 12);
});

