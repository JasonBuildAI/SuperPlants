import { Zombie } from '../Zombie.js';

export class ConeheadZombie extends Zombie {
    constructor(x, y, width, height, row) {
        super('conehead', x, y, width, height, row);
        this.health = 560;
        this.maxHealth = 560;
        this.speed = 0.3;
        this.baseSpeed = 0.3;
    }
}
