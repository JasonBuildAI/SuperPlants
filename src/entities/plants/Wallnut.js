import { Plant } from '../Plant.js';

export class Wallnut extends Plant {
    constructor(x, y, width, height, row, col) {
        super('wallnut', x, y, width, height, row, col);
        this.health = 400;
        this.maxHealth = 400;
    }
}
