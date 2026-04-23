class Entity {
  constructor(
    x = 0,
    y = 0,
    entityType,
    health,
    isPassable = true,
    owner = null,
    maxHealth = health
  ) {
    this.x = x;
    this.y = y;
    this.entityType = entityType;

    const resolvedMax = typeof maxHealth === "number" ? maxHealth : health;
    if (typeof resolvedMax === "number") {
      this.maxHealth = resolvedMax;
      this.health = typeof health === "number" ? health : resolvedMax;
    }

    this.isPassable = isPassable;
    this.owner = owner;
  }

  getX() {
    return this.x;
  }

  getY() {
    return this.y;
  }

  takeDamage(damage) {
    this.currentHp = Math.max(0, this.currentHp - damage);
  }


}

export default Entity;
