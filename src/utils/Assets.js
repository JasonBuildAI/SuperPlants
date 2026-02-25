export class Assets {
    constructor() {
        this.images = {};
        this.sounds = {};
        this.loaded = false;
    }

    load() {
        return new Promise((resolve) => {
            this.loaded = true;
            resolve();
        });
    }

    drawPlant(ctx, plant, x, y, width, height) {
        const centerX = x + width / 2;
        const centerY = y + height / 2;

        switch(plant.type) {
            case 'sunflower':
                this.drawSunflower(ctx, centerX, centerY, width, height, plant.health, plant.maxHealth, plant.animationFrame);
                break;
            case 'peashooter':
                this.drawPeashooter(ctx, centerX, centerY, width, height, plant.health, plant.maxHealth, plant.animationFrame);
                break;
            case 'doublepeashooter':
                this.drawDoublePeashooter(ctx, centerX, centerY, width, height, plant.health, plant.maxHealth, plant.animationFrame);
                break;
            case 'wallnut':
                this.drawWallnut(ctx, centerX, centerY, width, height, plant.health, plant.maxHealth, plant.animationFrame);
                break;
            case 'iceshooter':
                this.drawIceShooter(ctx, centerX, centerY, width, height, plant.health, plant.maxHealth, plant.animationFrame);
                break;
        }
    }

    drawSunflower(ctx, x, y, w, h, health, maxHealth, frame) {
        const sway = Math.sin(frame * 0.1) * 3;
        
        ctx.fillStyle = '#4CAF50';
        ctx.fillRect(x - 5, y + 10, 10, h / 2);
        
        const gradient = ctx.createRadialGradient(x, y + sway, 0, x, y + sway, w / 3);
        gradient.addColorStop(0, '#FFEB3B');
        gradient.addColorStop(1, '#FFC107');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y + sway, w / 3, 0, Math.PI * 2);
        ctx.fill();
        
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2 + frame * 0.02;
            ctx.fillStyle = '#FFD54F';
            ctx.beginPath();
            ctx.ellipse(x + Math.cos(angle) * w / 4, y + sway + Math.sin(angle) * w / 4, w / 8, w / 16, angle, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.fillStyle = '#FF8F00';
        ctx.beginPath();
        ctx.arc(x, y + sway, w / 8, 0, Math.PI * 2);
        ctx.fill();
        
        this.drawHealthBar(ctx, x, y - h / 2, w, health, maxHealth);
    }

    drawPeashooter(ctx, x, y, w, h, health, maxHealth, frame) {
        const sway = Math.sin(frame * 0.08) * 2;
        
        ctx.fillStyle = '#4CAF50';
        ctx.fillRect(x - 6, y + 15, 12, h / 2);
        
        ctx.fillStyle = '#8BC34A';
        ctx.beginPath();
        ctx.ellipse(x, y + sway, w / 2.5, w / 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#2E7D32';
        ctx.beginPath();
        ctx.ellipse(x + w / 4, y + sway - 5, w / 4, w / 6, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(x - 5, y + sway - 5, 8, 0, Math.PI * 2);
        ctx.arc(x + 5, y + sway - 5, 8, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(x - 3, y + sway - 5, 4, 0, Math.PI * 2);
        ctx.arc(x + 7, y + sway - 5, 4, 0, Math.PI * 2);
        ctx.fill();
        
        this.drawHealthBar(ctx, x, y - h / 2, w, health, maxHealth);
    }

    drawDoublePeashooter(ctx, x, y, w, h, health, maxHealth, frame) {
        const sway = Math.sin(frame * 0.08) * 2;
        
        ctx.fillStyle = '#558B2F';
        ctx.fillRect(x - 8, y + 15, 16, h / 2);
        
        ctx.fillStyle = '#9CCC65';
        ctx.beginPath();
        ctx.ellipse(x, y + sway, w / 2.2, w / 2.5, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#33691E';
        ctx.beginPath();
        ctx.ellipse(x + w / 4, y + sway - 10, w / 4, w / 6, 0, 0, Math.PI * 2);
        ctx.ellipse(x + w / 4, y + sway + 5, w / 4, w / 6, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(x - 5, y + sway - 8, 6, 0, Math.PI * 2);
        ctx.arc(x + 5, y + sway - 8, 6, 0, Math.PI * 2);
        ctx.arc(x - 5, y + sway + 7, 6, 0, Math.PI * 2);
        ctx.arc(x + 5, y + sway + 7, 6, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(x - 3, y + sway - 8, 3, 0, Math.PI * 2);
        ctx.arc(x + 7, y + sway - 8, 3, 0, Math.PI * 2);
        ctx.arc(x - 3, y + sway + 7, 3, 0, Math.PI * 2);
        ctx.arc(x + 7, y + sway + 7, 3, 0, Math.PI * 2);
        ctx.fill();
        
        this.drawHealthBar(ctx, x, y - h / 2, w, health, maxHealth);
    }

    drawWallnut(ctx, x, y, w, h, health, maxHealth, frame) {
        const wobble = Math.sin(frame * 0.05) * 1;
        
        let bodyColor = '#8D6E63';
        let headColor = '#A1887F';
        if (health < maxHealth * 0.3) {
            bodyColor = '#5D4037';
            headColor = '#6D4C41';
        } else if (health < maxHealth * 0.6) {
            bodyColor = '#795548';
            headColor = '#8D6E63';
        }
        
        ctx.fillStyle = bodyColor;
        ctx.beginPath();
        ctx.ellipse(x, y + wobble, w / 2.5, w / 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = headColor;
        ctx.beginPath();
        ctx.ellipse(x, y + wobble - 5, w / 3, w / 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#5D4037';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x - 8, y + wobble - 5, 8, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x + 5, y + wobble + 3, 6, 0, Math.PI * 2);
        ctx.stroke();
        
        ctx.fillStyle = '#3E2723';
        ctx.beginPath();
        ctx.ellipse(x - 8, y + wobble - 5, 4, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 8, y + wobble - 5, 4, 5, 0, 0, Math.PI * 2);
        ctx.fill();
        
        this.drawHealthBar(ctx, x, y - h / 2, w, health, maxHealth);
    }

    drawIceShooter(ctx, x, y, w, h, health, maxHealth, frame) {
        const sway = Math.sin(frame * 0.08) * 2;
        const sparkle = Math.sin(frame * 0.15) * 0.3 + 0.7;
        
        ctx.fillStyle = '#0288D1';
        ctx.fillRect(x - 6, y + 15, 12, h / 2);
        
        ctx.fillStyle = `rgba(100, 200, 255, ${sparkle})`;
        ctx.beginPath();
        ctx.ellipse(x, y + sway, w / 2.5, w / 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#0277BD';
        ctx.beginPath();
        ctx.ellipse(x + w / 4, y + sway - 5, w / 4, w / 6, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'white';
        ctx.beginPath();
        ctx.arc(x - 5, y + sway - 5, 8, 0, Math.PI * 2);
        ctx.arc(x + 5, y + sway - 5, 8, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#01579B';
        ctx.beginPath();
        ctx.arc(x - 3, y + sway - 5, 4, 0, Math.PI * 2);
        ctx.arc(x + 7, y + sway - 5, 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = `rgba(255, 255, 255, ${sparkle * 0.5})`;
        ctx.lineWidth = 2;
        for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2 + frame * 0.05;
            ctx.beginPath();
            ctx.moveTo(x + Math.cos(angle) * w / 3, y + sway + Math.sin(angle) * w / 3);
            ctx.lineTo(x + Math.cos(angle) * w / 2.2, y + sway + Math.sin(angle) * w / 2.2);
            ctx.stroke();
        }
        
        this.drawHealthBar(ctx, x, y - h / 2, w, health, maxHealth);
    }

    drawZombie(ctx, zombie, x, y, width, height) {
        const centerX = x + width / 2;
        const centerY = y + height / 2;
        const walk = Math.sin(zombie.animationFrame * 0.1) * 3;

        switch(zombie.type) {
            case 'normal':
                this.drawNormalZombie(ctx, centerX, centerY, width, height, zombie.health, zombie.maxHealth, zombie.animationFrame, walk, zombie.slowed);
                break;
            case 'conehead':
                this.drawConeheadZombie(ctx, centerX, centerY, width, height, zombie.health, zombie.maxHealth, zombie.animationFrame, walk, zombie.slowed);
                break;
            case 'buckethead':
                this.drawBucketheadZombie(ctx, centerX, centerY, width, height, zombie.health, zombie.maxHealth, zombie.animationFrame, walk, zombie.slowed);
                break;
        }
    }

    drawNormalZombie(ctx, x, y, w, h, health, maxHealth, frame, walk, slowed) {
        const color = slowed ? '#87CEEB' : '#7CB342';
        
        ctx.fillStyle = slowed ? '#5C6BC0' : '#5D4037';
        ctx.fillRect(x - 12, y + 5 + walk, 24, h / 2);
        
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.ellipse(x, y + walk, w / 3, w / 2.5, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#FFCCBC';
        ctx.beginPath();
        ctx.arc(x, y - 20 + walk, w / 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#4E342E';
        ctx.beginPath();
        ctx.ellipse(x - 5, y - 25 + walk, w / 5, w / 6, -0.3, 0, Math.PI * 2);
        ctx.ellipse(x + 8, y - 28 + walk, w / 6, w / 7, 0.4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#FF5722';
        ctx.beginPath();
        ctx.arc(x - 5, y - 22 + walk, 4, 0, Math.PI * 2);
        ctx.arc(x + 5, y - 22 + walk, 4, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = 'black';
        ctx.beginPath();
        ctx.arc(x - 5, y - 22 + walk, 2, 0, Math.PI * 2);
        ctx.arc(x + 5, y - 22 + walk, 2, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.strokeStyle = '#4E342E';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(x, y - 15 + walk, 6, 0, Math.PI);
        ctx.stroke();
        
        this.drawZombieArms(ctx, x, y, w, frame, walk);
        this.drawHealthBar(ctx, x, y - h / 2, w, health, maxHealth);
    }

    drawConeheadZombie(ctx, x, y, w, h, health, maxHealth, frame, walk, slowed) {
        this.drawNormalZombie(ctx, x, y, w, h, health, maxHealth, frame, walk, slowed);
        
        const coneHealth = Math.max(0, health - 200);
        if (coneHealth > 0) {
            const coneColor = slowed ? '#B3E5FC' : '#FF9800';
            ctx.fillStyle = coneColor;
            ctx.beginPath();
            ctx.moveTo(x, y - 55 + walk);
            ctx.lineTo(x - 15, y - 20 + walk);
            ctx.lineTo(x + 15, y - 20 + walk);
            ctx.closePath();
            ctx.fill();
            
            ctx.strokeStyle = slowed ? '#4FC3F7' : '#E65100';
            ctx.lineWidth = 2;
            ctx.stroke();
        }
    }

    drawBucketheadZombie(ctx, x, y, w, h, health, maxHealth, frame, walk, slowed) {
        this.drawNormalZombie(ctx, x, y, w, h, health, maxHealth, frame, walk, slowed);
        
        const bucketHealth = Math.max(0, health - 200);
        if (bucketHealth > 0) {
            const bucketColor = slowed ? '#90A4AE' : '#616161';
            ctx.fillStyle = bucketColor;
            ctx.beginPath();
            ctx.ellipse(x, y - 35 + walk, 18, 22, 0, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = slowed ? '#546E7A' : '#424242';
            ctx.beginPath();
            ctx.ellipse(x, y - 15 + walk, 20, 6, 0, 0, Math.PI * 2);
            ctx.fill();
        }
    }

    drawZombieArms(ctx, x, y, w, frame, walk) {
        const armSwing = Math.sin(frame * 0.15) * 10;
        
        ctx.fillStyle = '#FFCCBC';
        ctx.save();
        ctx.translate(x - 18, y + walk);
        ctx.rotate(0.3 + armSwing * 0.02);
        ctx.fillRect(-5, 0, 10, 30);
        ctx.restore();
        
        ctx.save();
        ctx.translate(x + 18, y + walk);
        ctx.rotate(-0.3 - armSwing * 0.02);
        ctx.fillRect(-5, 0, 10, 30);
        ctx.restore();
    }

    drawProjectile(ctx, projectile, x, y, size) {
        if (projectile.type === 'pea') {
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
            gradient.addColorStop(0, '#8BC34A');
            gradient.addColorStop(1, '#4CAF50');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
            ctx.beginPath();
            ctx.arc(x - 2, y - 2, size / 3, 0, Math.PI * 2);
            ctx.fill();
        } else if (projectile.type === 'ice') {
            const gradient = ctx.createRadialGradient(x, y, 0, x, y, size);
            gradient.addColorStop(0, '#B3E5FC');
            gradient.addColorStop(1, '#03A9F4');
            ctx.fillStyle = gradient;
            ctx.beginPath();
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
            
            ctx.strokeStyle = 'rgba(255, 255, 255, 0.8)';
            ctx.lineWidth = 1;
            for (let i = 0; i < 4; i++) {
                const angle = (i / 4) * Math.PI * 2;
                ctx.beginPath();
                ctx.moveTo(x, y);
                ctx.lineTo(x + Math.cos(angle) * size * 1.2, y + Math.sin(angle) * size * 1.2);
                ctx.stroke();
            }
        }
    }

    drawSun(ctx, sun, x, y, size) {
        const pulse = Math.sin(sun.animationFrame * 0.1) * 0.1 + 1;
        const scale = size * pulse;
        
        const gradient = ctx.createRadialGradient(x, y, 0, x, y, scale);
        gradient.addColorStop(0, '#FFF59D');
        gradient.addColorStop(0.5, '#FFEB3B');
        gradient.addColorStop(1, '#FFC107');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y, scale, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#FFD54F';
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2 + sun.animationFrame * 0.03;
            ctx.beginPath();
            ctx.ellipse(x + Math.cos(angle) * scale * 0.8, y + Math.sin(angle) * scale * 0.8, scale / 3, scale / 6, angle, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.beginPath();
        ctx.arc(x - scale / 3, y - scale / 3, scale / 4, 0, Math.PI * 2);
        ctx.fill();
    }

    drawHealthBar(ctx, x, y, width, health, maxHealth) {
        const barWidth = width * 0.8;
        const barHeight = 6;
        const barX = x - barWidth / 2;
        const barY = y - 15;
        
        ctx.fillStyle = '#333';
        ctx.fillRect(barX, barY, barWidth, barHeight);
        
        const healthPercent = health / maxHealth;
        let healthColor = '#4CAF50';
        if (healthPercent < 0.3) healthColor = '#F44336';
        else if (healthPercent < 0.6) healthColor = '#FF9800';
        
        ctx.fillStyle = healthColor;
        ctx.fillRect(barX, barY, barWidth * healthPercent, barHeight);
        
        ctx.strokeStyle = '#222';
        ctx.lineWidth = 1;
        ctx.strokeRect(barX, barY, barWidth, barHeight);
    }

    drawLawn(ctx, width, height) {
        const grassTop = height * 0.3;
        const grassHeight = height - grassTop;
        
        const skyGradient = ctx.createLinearGradient(0, 0, 0, grassTop);
        skyGradient.addColorStop(0, '#87CEEB');
        skyGradient.addColorStop(1, '#B3E5FC');
        ctx.fillStyle = skyGradient;
        ctx.fillRect(0, 0, width, grassTop);
        
        this.drawClouds(ctx, width, grassTop);
        
        const grassGradient = ctx.createLinearGradient(0, grassTop, 0, height);
        grassGradient.addColorStop(0, '#7CB342');
        grassGradient.addColorStop(1, '#558B2F');
        ctx.fillStyle = grassGradient;
        ctx.fillRect(0, grassTop, width, grassHeight);
        
        const cellWidth = width / 9;
        const cellHeight = grassHeight / 5;
        
        ctx.strokeStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.lineWidth = 1;
        
        for (let row = 0; row < 5; row++) {
            for (let col = 0; col < 9; col++) {
                const x = col * cellWidth;
                const y = grassTop + row * cellHeight;
                
                ctx.fillStyle = (row + col) % 2 === 0 ? 'rgba(124, 179, 66, 0.3)' : 'rgba(85, 139, 47, 0.3)';
                ctx.fillRect(x + 2, y + 2, cellWidth - 4, cellHeight - 4);
            }
        }
    }

    drawClouds(ctx, width, height) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        
        this.drawCloud(ctx, 100, 50, 40);
        this.drawCloud(ctx, 300, 80, 50);
        this.drawCloud(ctx, 600, 40, 35);
        this.drawCloud(ctx, 800, 70, 45);
    }

    drawCloud(ctx, x, y, size) {
        ctx.beginPath();
        ctx.arc(x, y, size, 0, Math.PI * 2);
        ctx.arc(x + size * 0.8, y - size * 0.2, size * 0.7, 0, Math.PI * 2);
        ctx.arc(x + size * 1.5, y, size * 0.8, 0, Math.PI * 2);
        ctx.fill();
    }
}

export const assets = new Assets();
