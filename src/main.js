const canvas = document.getElementById('game-canvas');
const container = document.getElementById('game-container');
const ctx = canvas.getContext('2d');

canvas.width = container.offsetWidth;
canvas.height = container.offsetHeight;

const GRASS_TOP = canvas.height * 0.3;
const CELL_WIDTH = canvas.width / 9;
const CELL_HEIGHT = (canvas.height - GRASS_TOP) / 5;
const GRID_ROWS = 5;
const GRID_COLS = 9;

let sun = 50;
let score = 0;
let currentWave = 0;
let maxWaves = 5;
let running = false;
let paused = false;
let gameOver = false;
let win = false;
let lastTime = 0;
let naturalSunTimer = 0;
let naturalSunInterval = 8000;
let selectedPlant = null;

let plants = [];
let zombies = [];
let projectiles = [];
let suns = [];
let grid = [];
let waveTimer = 0;
let waveStarted = false;
let zombiesSpawned = 0;
let zombiesToSpawn = 0;
let betweenWaves = true;
let betweenWaveTimer = 3000;

const plantCosts = {
    sunflower: 50,
    peashooter: 100,
    wallnut: 50
};

function initGrid() {
    grid = [];
    for (let row = 0; row < GRID_ROWS; row++) {
        grid[row] = [];
        for (let col = 0; col < GRID_COLS; col++) {
            grid[row][col] = null;
        }
    }
}

initGrid();

function drawLawn() {
    const skyGradient = ctx.createLinearGradient(0, 0, 0, GRASS_TOP);
    skyGradient.addColorStop(0, '#87CEEB');
    skyGradient.addColorStop(1, '#B3E5FC');
    ctx.fillStyle = skyGradient;
    ctx.fillRect(0, 0, canvas.width, GRASS_TOP);

    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    drawCloud(100, 50, 40);
    drawCloud(300, 80, 50);
    drawCloud(600, 40, 35);
    drawCloud(800, 70, 45);

    const grassGradient = ctx.createLinearGradient(0, GRASS_TOP, 0, canvas.height);
    grassGradient.addColorStop(0, '#7CB342');
    grassGradient.addColorStop(1, '#558B2F');
    ctx.fillStyle = grassGradient;
    ctx.fillRect(0, GRASS_TOP, canvas.width, canvas.height - GRASS_TOP);

    for (let row = 0; row < GRID_ROWS; row++) {
        for (let col = 0; col < GRID_COLS; col++) {
            const x = col * CELL_WIDTH;
            const y = GRASS_TOP + row * CELL_HEIGHT;
            ctx.fillStyle = (row + col) % 2 === 0 ? 'rgba(124, 179, 66, 0.3)' : 'rgba(85, 139, 47, 0.3)';
            ctx.fillRect(x + 2, y + 2, CELL_WIDTH - 4, CELL_HEIGHT - 4);
        }
    }
}

function drawCloud(x, y, size) {
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.arc(x + size * 0.8, y - size * 0.2, size * 0.7, 0, Math.PI * 2);
    ctx.arc(x + size * 1.5, y, size * 0.8, 0, Math.PI * 2);
    ctx.fill();
}

function drawPlant(plant) {
    const x = plant.x + CELL_WIDTH / 2;
    const y = plant.y + CELL_HEIGHT / 2;

    if (plant.type === 'sunflower') {
        const sway = Math.sin(plant.frame * 0.1) * 3;
        
        ctx.fillStyle = '#4CAF50';
        ctx.fillRect(x - 5, y + 10, 10, CELL_HEIGHT / 2);
        
        const gradient = ctx.createRadialGradient(x, y + sway, 0, x, y + sway, CELL_WIDTH / 3);
        gradient.addColorStop(0, '#FFEB3B');
        gradient.addColorStop(1, '#FFC107');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(x, y + sway, CELL_WIDTH / 3, 0, Math.PI * 2);
        ctx.fill();
        
        for (let i = 0; i < 8; i++) {
            const angle = (i / 8) * Math.PI * 2 + plant.frame * 0.02;
            ctx.fillStyle = '#FFD54F';
            ctx.beginPath();
            ctx.ellipse(x + Math.cos(angle) * CELL_WIDTH / 4, y + sway + Math.sin(angle) * CELL_WIDTH / 4, CELL_WIDTH / 8, CELL_WIDTH / 16, angle, 0, Math.PI * 2);
            ctx.fill();
        }
        
        ctx.fillStyle = '#FF8F00';
        ctx.beginPath();
        ctx.arc(x, y + sway, CELL_WIDTH / 8, 0, Math.PI * 2);
        ctx.fill();
    } else if (plant.type === 'peashooter') {
        const sway = Math.sin(plant.frame * 0.08) * 2;
        
        ctx.fillStyle = '#4CAF50';
        ctx.fillRect(x - 6, y + 15, 12, CELL_HEIGHT / 2);
        
        ctx.fillStyle = '#8BC34A';
        ctx.beginPath();
        ctx.ellipse(x, y + sway, CELL_WIDTH / 2.5, CELL_WIDTH / 2.8, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#2E7D32';
        ctx.beginPath();
        ctx.ellipse(x + CELL_WIDTH / 4, y + sway - 5, CELL_WIDTH / 4, CELL_WIDTH / 6, 0, 0, Math.PI * 2);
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
    } else if (plant.type === 'wallnut') {
        ctx.fillStyle = '#8D6E63';
        ctx.beginPath();
        ctx.ellipse(x, y, CELL_WIDTH / 2.5, CELL_WIDTH / 2.2, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#A1887F';
        ctx.beginPath();
        ctx.ellipse(x, y - 5, CELL_WIDTH / 3, CELL_WIDTH / 3.5, 0, 0, Math.PI * 2);
        ctx.fill();
        
        ctx.fillStyle = '#3E2723';
        ctx.beginPath();
        ctx.ellipse(x - 8, y - 5, 4, 5, 0, 0, Math.PI * 2);
        ctx.ellipse(x + 8, y - 5, 4, 5, 0, 0, Math.PI * 2);
        ctx.fill();
    }

    drawHealthBar(x, y - CELL_HEIGHT / 2, CELL_WIDTH, plant.health, plant.maxHealth);
}

function drawHealthBar(x, y, width, health, maxHealth) {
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

function drawZombie(zombie) {
    const x = zombie.x + zombie.width / 2;
    const y = zombie.y + zombie.height / 2;
    const walk = Math.sin(zombie.frame * 0.1) * 3;

    ctx.fillStyle = '#7CB342';
    ctx.fillRect(x - 12, y + 5 + walk, 24, zombie.height / 2);
    
    ctx.fillStyle = zombie.slowed ? '#87CEEB' : '#7CB342';
    ctx.beginPath();
    ctx.ellipse(x, y + walk, zombie.width / 3, zombie.width / 2.5, 0, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#FFCCBC';
    ctx.beginPath();
    ctx.arc(x, y - 20 + walk, zombie.width / 4, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#4E342E';
    ctx.beginPath();
    ctx.ellipse(x - 5, y - 25 + walk, zombie.width / 5, zombie.width / 6, -0.3, 0, Math.PI * 2);
    ctx.ellipse(x + 8, y - 28 + walk, zombie.width / 6, zombie.width / 7, 0.4, 0, Math.PI * 2);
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
    
    if (zombie.type === 'conehead') {
        ctx.fillStyle = '#FF9800';
        ctx.beginPath();
        ctx.moveTo(x, y - 55 + walk);
        ctx.lineTo(x - 15, y - 20 + walk);
        ctx.lineTo(x + 15, y - 20 + walk);
        ctx.closePath();
        ctx.fill();
    }
    
    if (zombie.type === 'buckethead') {
        ctx.fillStyle = '#616161';
        ctx.beginPath();
        ctx.ellipse(x, y - 35 + walk, 18, 22, 0, 0, Math.PI * 2);
        ctx.fill();
    }
    
    drawHealthBar(x, y - zombie.height / 2, zombie.width, zombie.health, zombie.maxHealth);
}

function drawProjectile(proj) {
    const x = proj.x + proj.width / 2;
    const y = proj.y + proj.height / 2;
    
    const gradient = ctx.createRadialGradient(x, y, 0, x, y, proj.width / 2);
    gradient.addColorStop(0, '#8BC34A');
    gradient.addColorStop(1, '#4CAF50');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(x, y, proj.width / 2, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.5)';
    ctx.beginPath();
    ctx.arc(x - 2, y - 2, proj.width / 6, 0, Math.PI * 2);
    ctx.fill();
}

function drawSun(sun) {
    const pulse = Math.sin(sun.frame * 0.1) * 0.1 + 1;
    const scale = sun.size * pulse;
    
    const gradient = ctx.createRadialGradient(sun.x, sun.y, 0, sun.x, sun.y, scale);
    gradient.addColorStop(0, '#FFF59D');
    gradient.addColorStop(0.5, '#FFEB3B');
    gradient.addColorStop(1, '#FFC107');
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(sun.x, sun.y, scale, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.fillStyle = '#FFD54F';
    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2 + sun.frame * 0.03;
        ctx.beginPath();
        ctx.ellipse(sun.x + Math.cos(angle) * scale * 0.8, sun.y + Math.sin(angle) * scale * 0.8, scale / 3, scale / 6, angle, 0, Math.PI * 2);
        ctx.fill();
    }
}

function updateUI() {
    document.getElementById('sun-count').textContent = sun;
    document.getElementById('wave-count').textContent = currentWave + '/' + maxWaves;
    document.getElementById('score').textContent = score;
    
    document.querySelectorAll('.plant-card').forEach(card => {
        const cost = plantCosts[card.dataset.plant];
        card.style.opacity = sun < cost ? '0.5' : '1';
    });
}

function startGame() {
    if (running) return;
    running = true;
    paused = false;
    gameOver = false;
    win = false;
    currentWave = 0;
    sun = 50;
    score = 0;
    plants = [];
    zombies = [];
    projectiles = [];
    suns = [];
    initGrid();
    waveStarted = false;
    zombiesSpawned = 0;
    zombiesToSpawn = 0;
    betweenWaves = true;
    betweenWaveTimer = 3000;
    
    document.getElementById('start-btn').disabled = true;
    document.getElementById('pause-btn').disabled = false;
    document.getElementById('restart-btn').disabled = false;
    document.getElementById('game-over').classList.add('hidden');
    
    lastTime = performance.now();
    gameLoop();
}

function togglePause() {
    if (!running || gameOver) return;
    paused = !paused;
    document.getElementById('pause-btn').textContent = paused ? '继续' : '暂停';
    if (!paused) {
        lastTime = performance.now();
        gameLoop();
    }
}

function restartGame() {
    document.getElementById('start-btn').disabled = false;
    document.getElementById('pause-btn').disabled = true;
    document.getElementById('restart-btn').disabled = true;
    document.getElementById('pause-btn').textContent = '暂停';
    document.getElementById('game-over').classList.add('hidden');
    running = false;
    paused = false;
    gameOver = false;
    initGrid();
    updateUI();
}

function endGame(isWin) {
    gameOver = true;
    win = isWin;
    const gameOverEl = document.getElementById('game-over');
    gameOverEl.classList.remove('hidden');
    if (win) {
        gameOverEl.classList.add('win');
        document.getElementById('game-over-title').textContent = '胜利！';
        document.getElementById('game-over-message').textContent = '恭喜你成功击退了所有僵尸！';
    } else {
        gameOverEl.classList.remove('win');
        document.getElementById('game-over-title').textContent = '游戏结束';
        document.getElementById('game-over-message').textContent = '再接再厉！';
    }
}

function gameLoop(currentTime = performance.now()) {
    if (!running || paused || gameOver) return;
    
    const deltaTime = currentTime - lastTime;
    lastTime = currentTime;
    
    update(deltaTime);
    render();
    
    requestAnimationFrame(gameLoop);
}

function update(deltaTime) {
    naturalSunTimer += deltaTime;
    if (naturalSunTimer >= naturalSunInterval) {
        naturalSunTimer = 0;
        const x = Math.random() * (canvas.width - 100) + 50;
        const targetY = GRASS_TOP + Math.random() * (canvas.height - GRASS_TOP - 100) + 50;
        suns.push({
            x: x, y: 50, targetY: targetY, size: 20, value: 25, frame: 0, falling: true, fallSpeed: 2, lifetime: 10000
        });
    }
    
    if (betweenWaves) {
        betweenWaveTimer -= deltaTime;
        if (betweenWaveTimer <= 0) {
            currentWave++;
            betweenWaves = false;
            waveStarted = true;
            zombiesSpawned = 0;
            zombiesToSpawn = 5 + currentWave * 2;
        }
    } else if (zombiesSpawned < zombiesToSpawn) {
        waveTimer += deltaTime;
        if (waveTimer >= 3000) {
            waveTimer = 0;
            const row = Math.floor(Math.random() * 5);
            const y = GRASS_TOP + row * CELL_HEIGHT + CELL_HEIGHT / 4;
            let type = 'normal';
            if (currentWave >= 3 && Math.random() < 0.3) type = 'conehead';
            if (currentWave >= 5 && Math.random() < 0.2) type = 'buckethead';
            
            zombies.push({
                type: type, x: canvas.width + 50, y: y, width: 50, height: 80, row: row,
                health: type === 'buckethead' ? 1000 : type === 'conehead' ? 500 : 200,
                maxHealth: type === 'buckethead' ? 1000 : type === 'conehead' ? 500 : 200,
                speed: 0.3, frame: 0, attacking: false, attackCooldown: 0, slowed: false, slowTimer: 0
            });
            zombiesSpawned++;
        }
    }
    
    plants.forEach(plant => {
        plant.frame++;
        
        if (plant.type === 'sunflower') {
            plant.sunTimer = (plant.sunTimer || 0) + deltaTime;
            if (plant.sunTimer >= 10000) {
                plant.sunTimer = 0;
                suns.push({
                    x: plant.x + CELL_WIDTH / 2, y: plant.y + 10, targetY: plant.y + 30,
                    size: 20, value: 25, frame: 0, falling: true, fallSpeed: 2, lifetime: 10000
                });
            }
        }
        
        if (plant.type === 'peashooter') {
            plant.shootTimer = (plant.shootTimer || 0) + deltaTime;
            if (plant.shootTimer >= 1500) {
                const hasZombie = zombies.some(z => z.row === plant.row && z.x > plant.x);
                if (hasZombie) {
                    plant.shootTimer = 0;
                    projectiles.push({
                        x: plant.x + CELL_WIDTH * 0.7, y: plant.y + CELL_HEIGHT / 2 - 8,
                        width: 16, height: 16, row: plant.row, speed: 4, damage: 20
                    });
                }
            }
        }
    });
    
    zombies.forEach(zombie => {
        zombie.frame++;
        zombie.attackCooldown -= deltaTime;
        
        if (zombie.slowed) {
            zombie.slowTimer -= deltaTime;
            if (zombie.slowTimer <= 0) {
                zombie.slowed = false;
                zombie.speed = 0.3;
            }
        }
        
        const col = Math.floor((zombie.x + zombie.width / 2) / CELL_WIDTH);
        const plant = grid[zombie.row] && grid[zombie.row][col];
        
        if (plant) {
            zombie.attacking = true;
            if (zombie.attackCooldown <= 0) {
                zombie.attackCooldown = 1000;
                plant.health -= 20;
                if (plant.health <= 0) {
                    grid[plant.row][plant.col] = null;
                    plants = plants.filter(p => p !== plant);
                }
            }
        } else {
            zombie.attacking = false;
            zombie.x -= zombie.slowed ? zombie.speed * 0.5 : zombie.speed;
        }
    });
    
    projectiles.forEach(proj => {
        proj.x += proj.speed;
        if (proj.x > canvas.width + 50) proj.alive = false;
        
        zombies.forEach(zombie => {
            if (proj.alive && zombie.row === proj.row) {
                const dx = (proj.x + proj.width / 2) - (zombie.x + zombie.width / 2);
                const dy = (proj.y + proj.height / 2) - (zombie.y + zombie.height / 2);
                const dist = Math.sqrt(dx * dx + dy * dy);
                if (dist < proj.width / 2 + zombie.width / 3) {
                    zombie.health -= proj.damage;
                    proj.alive = false;
                    if (zombie.health <= 0) {
                        score += zombie.type === 'buckethead' ? 100 : zombie.type === 'conehead' ? 50 : 25;
                    }
                }
            }
        });
    });
    
    suns.forEach(sun => {
        sun.frame++;
        sun.lifetime -= deltaTime;
        if (sun.falling && sun.y < sun.targetY) {
            sun.y += sun.fallSpeed;
            if (sun.y >= sun.targetY) {
                sun.falling = false;
            }
        }
    });
    
    plants = plants.filter(p => p.health > 0);
    zombies = zombies.filter(z => z.health > 0);
    projectiles = projectiles.filter(p => p.alive !== false);
    suns = suns.filter(s => s.lifetime > 0);
    
    for (const zombie of zombies) {
        if (zombie.x < -zombie.width) {
            endGame(false);
            return;
        }
    }
    
    if (waveStarted && zombiesSpawned >= zombiesToSpawn && zombies.length === 0) {
        waveStarted = false;
        if (currentWave >= maxWaves) {
            endGame(true);
        } else {
            betweenWaves = true;
            betweenWaveTimer = 10000;
        }
    }
    
    updateUI();
}

function render() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawLawn();
    plants.forEach(drawPlant);
    zombies.forEach(drawZombie);
    projectiles.forEach(drawProjectile);
    suns.forEach(drawSun);
    
    if (paused) {
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = 'white';
        ctx.font = 'bold 48px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('暂停', canvas.width / 2, canvas.height / 2);
    }
}

canvas.addEventListener('click', (e) => {
    if (!running || paused || gameOver) return;
    
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    for (let i = suns.length - 1; i >= 0; i--) {
        const s = suns[i];
        const dx = x - s.x;
        const dy = y - s.y;
        if (Math.sqrt(dx * dx + dy * dy) < s.size + 10) {
            sun += s.value;
            suns.splice(i, 1);
            updateUI();
            return;
        }
    }
    
    if (selectedPlant) {
        const col = Math.floor(x / CELL_WIDTH);
        const row = Math.floor((y - GRASS_TOP) / CELL_HEIGHT);
        
        if (row >= 0 && row < GRID_ROWS && col >= 0 && col < GRID_COLS) {
            if (!grid[row][col]) {
                const cost = plantCosts[selectedPlant];
                if (sun >= cost) {
                    sun -= cost;
                    const plant = {
                        type: selectedPlant,
                        x: col * CELL_WIDTH,
                        y: GRASS_TOP + row * CELL_HEIGHT,
                        row: row,
                        col: col,
                        health: selectedPlant === 'wallnut' ? 400 : 100,
                        maxHealth: selectedPlant === 'wallnut' ? 400 : 100,
                        frame: 0
                    };
                    plants.push(plant);
                    grid[row][col] = plant;
                    selectedPlant = null;
                    document.querySelectorAll('.plant-card').forEach(c => c.classList.remove('selected'));
                    updateUI();
                }
            }
        }
    }
});

document.querySelectorAll('.plant-card').forEach(card => {
    card.addEventListener('click', (e) => {
        e.stopPropagation();
        const type = card.dataset.plant;
        if (selectedPlant === type) {
            selectedPlant = null;
            document.querySelectorAll('.plant-card').forEach(c => c.classList.remove('selected'));
        } else {
            selectedPlant = type;
            document.querySelectorAll('.plant-card').forEach(c => c.classList.remove('selected'));
            card.classList.add('selected');
        }
    });
});

document.getElementById('start-btn').addEventListener('click', startGame);
document.getElementById('pause-btn').addEventListener('click', togglePause);
document.getElementById('restart-btn').addEventListener('click', restartGame);
document.getElementById('retry-btn').addEventListener('click', () => {
    document.getElementById('game-over').classList.add('hidden');
    restartGame();
});

updateUI();

function initialRender() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    drawLawn();
}
initialRender();
