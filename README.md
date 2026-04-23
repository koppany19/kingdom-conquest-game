# Turn-Based Fantasy Strategy Game ⚔️

A grid-based, turn-based strategy game focused on resource management, base building, and tactical combat. 
**This game was designed and developed collaboratively as a Team Project.**

## 🎯 Game Overview
Players start on opposite sides of a 14×10 grid with a Main Building and basic workers. The objective is to gather resources (Wheat, Wood, Gold), expand your base, train an army, and ultimately destroy the enemy's Main Building and all their units.

### ✨ Core Mechanics
* **Action Point (AP) System:** Each player has **3 AP per turn**. AP can be spent on moving units, building resource nodes, or attacking.
* **No AP Limits per Unit:** A player can spend all 3 AP on a single unit (e.g., moving a Dragon across the map and attacking in one turn).
* **Resource Generation:** Workers must be stationed on resource fields. Resource generation happens automatically at the start of the turn.
* **Victory Condition:** Total annihilation of the opponent's forces and Main Building.

---

## 🏛️ Economy & Building
Every action requires specific resources and Action Points.

### Building Costs
| Building Type | Wood Cost | Gold Cost | AP Cost | HP | Production/Turn |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Wheat Field** | 0 | 0 | 1 | 75 | 30 Wheat |
| **Lumber Camp** (Forest) | 0 | 0 | 1 | 75 | 20 Wood |
| **Gold Mine** | 20 | 0 | 1 | 75 | 15 Gold |
| **Main Building** | 40 | 20 | 2 | 150 | - |

*(Note: Up to 5 units can be stationed on a single resource field, scaling production linearly.)*

---

## 🛡️ Unit Roster & Stats
Combat units are used for attacking and defending but do not gather resources.

### Training Costs
| Unit | Wheat Cost | Gold Cost |
| :--- | :--- | :--- |
| **Worker** | 15 | 0 |
| **Militia** (Pitchfork) | 10 | 0 |
| **Footman** (Armored) | 15 | 5 |
| **Knight** | 25 | 10 |
| **Dragon** | 30 | 15 |

### Combat Statistics
| Unit | Attack | Defense | Health Points (HP) | Movement Range |
| :--- | :--- | :--- | :--- | :--- |
| **Worker** | 10 | 5 | 50 | 2 tiles |
| **Militia** | 15 | 5 | 50 | 2 tiles |
| **Footman** | 20 | 10 | 65 | 1 tile |
| **Knight** | 25 | 10 | 75 | 3 tiles |
| **Dragon** | 30 | 10 | 100 | 4 tiles |

---

## 📐 Software Architecture (Team Collaboration)
Since this was a collaborative team effort, strict architectural planning was required before implementation. Below are the core diagrams designed for the project:

### 1. Use Case Diagram
Illustrates the player's ability to manage units, gather resources, build, and attack.
<<<<<<< HEAD
*(Insert Use Case Image Here: `![Use Case Diagram](./path/to/usecase.png)`)*

### 2. Component & Package Diagrams
Details the modular structure of the game engine, separating UI, game logic, and data models.
*(Insert Component Image Here: `![Component Diagram](./path/to/component.png)`)*

### 3. Class Diagram
The core object-oriented design mapping out units, buildings, and the grid system.
*(Insert Class Diagram Image Here: `![Class Diagram](./path/to/classdiagram.png)`)*

---
*Created as a university team project.*
=======
*(Insert Use Case Image Here: `![Use Case Diagram](userStory.png`)*


### 2. Class Diagram
The core object-oriented design mapping out units, buildings, and the grid system.
*(Insert Class Diagram Image Here: `![Class Diagram](vegleges.drawio.svg)`)*

---
*Created as a university team project.*

>>>>>>> c90e1f3 (project added)
