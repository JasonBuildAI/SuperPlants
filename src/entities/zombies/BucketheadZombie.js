import { Zombie } from '../Zombie.js';

export class BucketheadZombie extends Zombie {
    constructor(x, y, width, height, row) {
        super('buckethead', x, y, width, height, row);
        this.health = 1300;
        this.maxHealth = 1300;
        this.speed = 0.3;
        this.baseSpeed = 0.3;
    }
}
