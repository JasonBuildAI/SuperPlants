export class Projectile {
    constructor(type, x, y, width, height, row, damage = 20) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.row = row;
        this.speed = 4;
        this.damage = damage;
        this.alive = true;
    }

    update(deltaTime) {
        this.x += this.speed;
        if (this.x > 950) {
            this.alive = false;
        }
    }

    draw(ctx, assets) {
        const centerX = this.x + this.width / 2;
        const centerY = this.y + this.height / 2;
        assets.drawProjectile(ctx, this, centerX, centerY, this.width / 2);
    }
}
