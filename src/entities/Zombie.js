export class Zombie {
    constructor(type, x, y, width, height, row) {
        this.type = type;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
        this.row = row;
        this.health = 200;
        this.maxHealth = 200;
        this.speed = 0.3;
        this.baseSpeed = 0.3;
        this.animationFrame = 0;
        this.alive = true;
        this.attacking = false;
        this.attackCooldown = 0;
        this.attackDamage = 20;
        this.attackRate = 1000;
        this.slowed = false;
        this.slowTimer = 0;
    }

    update(deltaTime) {
        this.animationFrame++;
        this.attackCooldown -= deltaTime;
        
        if (this.slowed) {
            this.slowTimer -= deltaTime;
            if (this.slowTimer <= 0) {
                this.slowed = false;
                this.speed = this.baseSpeed;
            }
        }
        
        if (!this.attacking) {
            this.x -= this.speed;
        }
    }

    applySlow(duration) {
        this.slowed = true;
        this.slowTimer = duration;
        this.speed = this.baseSpeed * 0.5;
    }

    takeDamage(damage) {
        this.health -= damage;
        if (this.health <= 0) {
            this.health = 0;
            this.alive = false;
        }
    }

    canAttack() {
        return this.attackCooldown <= 0;
    }

    attack() {
        this.attackCooldown = this.attackRate;
        return this.attackDamage;
    }

    draw(ctx, assets) {
        assets.drawZombie(ctx, this, this.x, this.y, this.width, this.height);
    }
}
