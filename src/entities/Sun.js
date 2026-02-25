export class Sun {
    constructor(x, y, targetY = null, value = 25) {
        this.x = x;
        this.y = y;
        this.startY = y;
        this.targetY = targetY;
        this.size = 20;
        this.value = value;
        this.alive = true;
        this.animationFrame = 0;
        this.lifetime = 10000;
        this.falling = targetY !== null;
        this.fallSpeed = 2;
        this.collected = false;
    }

    update(deltaTime) {
        this.animationFrame++;
        this.lifetime -= deltaTime;
        
        if (this.falling && this.y < this.targetY) {
            this.y += this.fallSpeed;
            if (this.y >= this.targetY) {
                this.y = this.targetY;
                this.falling = false;
            }
        }
        
        if (this.lifetime <= 0) {
            this.alive = false;
        }
    }

    collect() {
        if (!this.collected) {
            this.collected = true;
            this.alive = false;
            return this.value;
        }
        return 0;
    }

    draw(ctx, assets) {
        assets.drawSun(ctx, this, this.x, this.y, this.size);
    }
}
