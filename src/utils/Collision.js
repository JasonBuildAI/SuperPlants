export class Collision {
    static checkAABB(a, b) {
        return a.x < b.x + b.width &&
               a.x + a.width > b.x &&
               a.y < b.y + b.height &&
               a.y + a.height > b.y;
    }

    static checkCircle(a, b) {
        const dx = a.x - b.x;
        const dy = a.y - b.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        return distance < a.radius + b.radius;
    }

    static checkPointInRect(px, py, rect) {
        return px >= rect.x && px <= rect.x + rect.width &&
               py >= rect.y && py <= rect.y + rect.height;
    }

    static checkProjectileZombie(projectile, zombie) {
        const projCircle = {
            x: projectile.x + projectile.width / 2,
            y: projectile.y + projectile.height / 2,
            radius: Math.min(projectile.width, projectile.height) / 2
        };
        
        const zombieCircle = {
            x: zombie.x + zombie.width / 2,
            y: zombie.y + zombie.height / 2,
            radius: Math.min(zombie.width, zombie.height) / 2.5
        };
        
        return this.checkCircle(projCircle, zombieCircle);
    }

    static checkZombiePlant(zombie, plant) {
        const zombieBounds = {
            x: zombie.x,
            y: zombie.y,
            width: zombie.width * 0.6,
            height: zombie.height
        };
        
        const plantBounds = {
            x: plant.x,
            y: plant.y,
            width: plant.width,
            height: plant.height
        };
        
        return this.checkAABB(zombieBounds, plantBounds);
    }

    static checkSunCollect(sun, mouseX, mouseY) {
        const sunCircle = {
            x: sun.x,
            y: sun.y,
            radius: sun.size
        };
        
        const pointCircle = {
            x: mouseX,
            y: mouseY,
            radius: 0
        };
        
        return this.checkCircle(sunCircle, pointCircle);
    }
}
