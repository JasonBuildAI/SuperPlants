import { Plant } from '../Plant.js';

export class DoublePeashooter extends Plant {
    constructor(x, y, width, height, row, col) {
        super('doublepeashooter', x, y, width, height, row, col);
        this.health = 100;
        this.maxHealth = 100;
        this.shootTimer = 0;
        this.shootInterval = 1500;
    }

    update(deltaTime) {
        super.update(deltaTime);
        this.shootTimer += deltaTime;
    }

    canShoot() {
        return this.shootTimer >= this.shootInterval;
    }

    shoot() {
        this.shootTimer = 0;
        return { type: 'pea', damage: 20, double: true };
    }
}
