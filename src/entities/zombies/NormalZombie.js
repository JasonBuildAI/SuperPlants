import { Zombie } from '../Zombie.js';

export class NormalZombie extends Zombie {
    constructor(x, y, width, height, row) {
        super('normal', x, y, width, height, row);
        this.health = 200;
        this.maxHealth = 200;
        this.speed = 0.3;
        this.baseSpeed = 0.3;
    }
}
