export class Animation {
    constructor(frames, frameRate, loop = true) {
        this.frames = frames;
        this.frameRate = frameRate;
        this.loop = loop;
        this.currentFrame = 0;
        this.frameTimer = 0;
        this.finished = false;
    }

    update(deltaTime) {
        if (this.finished && !this.loop) return;

        this.frameTimer += deltaTime;
        if (this.frameTimer >= 1000 / this.frameRate) {
            this.frameTimer = 0;
            this.currentFrame++;
            
            if (this.currentFrame >= this.frames) {
                if (this.loop) {
                    this.currentFrame = 0;
                } else {
                    this.currentFrame = this.frames - 1;
                    this.finished = true;
                }
            }
        }
    }

    reset() {
        this.currentFrame = 0;
        this.frameTimer = 0;
        this.finished = false;
    }

    getCurrentFrame() {
        return this.currentFrame;
    }

    isFinished() {
        return this.finished;
    }
}

export class Tween {
    constructor(start, end, duration, easing = 'linear') {
        this.start = start;
        this.end = end;
        this.duration = duration;
        this.easing = easing;
        this.time = 0;
        this.finished = false;
        this.value = start;
    }

    update(deltaTime) {
        if (this.finished) return;

        this.time += deltaTime;
        const progress = Math.min(this.time / this.duration, 1);
        
        const easedProgress = this.applyEasing(progress);
        this.value = this.start + (this.end - this.start) * easedProgress;
        
        if (progress >= 1) {
            this.finished = true;
            this.value = this.end;
        }
    }

    applyEasing(t) {
        switch(this.easing) {
            case 'easeIn':
                return t * t;
            case 'easeOut':
                return t * (2 - t);
            case 'easeInOut':
                return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
            case 'bounce':
                if (t < 1 / 2.75) {
                    return 7.5625 * t * t;
                } else if (t < 2 / 2.75) {
                    return 7.5625 * (t -= 1.5 / 2.75) * t + 0.75;
                } else if (t < 2.5 / 2.75) {
                    return 7.5625 * (t -= 2.25 / 2.75) * t + 0.9375;
                } else {
                    return 7.5625 * (t -= 2.625 / 2.75) * t + 0.984375;
                }
            default:
                return t;
        }
    }

    reset() {
        this.time = 0;
        this.finished = false;
        this.value = this.start;
    }

    isFinished() {
        return this.finished;
    }

    getValue() {
        return this.value;
    }
}

export class Particle {
    constructor(x, y, vx, vy, life, color, size) {
        this.x = x;
        this.y = y;
        this.vx = vx;
        this.vy = vy;
        this.life = life;
        this.maxLife = life;
        this.color = color;
        this.size = size;
        this.alpha = 1;
    }

    update(deltaTime) {
        this.x += this.vx * deltaTime / 16;
        this.y += this.vy * deltaTime / 16;
        this.vy += 0.1;
        this.life -= deltaTime;
        this.alpha = this.life / this.maxLife;
    }

    isDead() {
        return this.life <= 0;
    }

    draw(ctx) {
        ctx.globalAlpha = this.alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }
}

export class ParticleSystem {
    constructor() {
        this.particles = [];
    }

    emit(x, y, count, options = {}) {
        const {
            speed = 3,
            life = 500,
            colors = ['#FFEB3B', '#FFC107', '#FF9800'],
            sizes = [3, 4, 5]
        } = options;

        for (let i = 0; i < count; i++) {
            const angle = Math.random() * Math.PI * 2;
            const velocity = Math.random() * speed + 1;
            const vx = Math.cos(angle) * velocity;
            const vy = Math.sin(angle) * velocity - 2;
            const color = colors[Math.floor(Math.random() * colors.length)];
            const size = sizes[Math.floor(Math.random() * sizes.length)];
            
            this.particles.push(new Particle(x, y, vx, vy, life, color, size));
        }
    }

    update(deltaTime) {
        this.particles = this.particles.filter(particle => {
            particle.update(deltaTime);
            return !particle.isDead();
        });
    }

    draw(ctx) {
        this.particles.forEach(particle => particle.draw(ctx));
    }

    clear() {
        this.particles = [];
    }
}
