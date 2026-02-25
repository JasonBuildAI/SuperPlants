export class Plant {
    constructor(type, x, y, width, height, row, col) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.row = row;
        this.col = col;
        this.health = 100;
        this.maxHealth = 100;
        this.animationFrame = 0;
        this.alive = true;
    }

    update(deltaTime) {
        this.animationFrame++;
    }

    takeDamage(damage) {
        this.health -= damage;
        if (this.health <= 0) {
            this.health = 0;
            this.alive = false;
        }
    }

    draw(ctx, assets) {
        assets.drawPlant(ctx, this, this.x, this.y, this.width, this.height);
    }
}
