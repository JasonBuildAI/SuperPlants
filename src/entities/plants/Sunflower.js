import { Plant } from '../Plant.js';

export class Sunflower extends Plant {
    constructor(x, y, width, height, row, col) {
        super('sunflower', x, y, width, height, row, col);
        this.health = 100;
        this.maxHealth = 100;
        this.sunProductionTimer = 0;
        this.sunProductionInterval = 10000;
    }

    update(deltaTime) {
        super.update(deltaTime);
        this.sunProductionTimer += deltaTime;
    }

    canProduceSun() {
        return this.sunProductionTimer >= this.sunProductionInterval;
    }

    produceSun() {
        this.sunProductionTimer = 0;
        return true;
    }
}
