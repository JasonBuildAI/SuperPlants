import { Grid } from './Grid.js';
import { WaveManager } from './WaveManager.js';
import { InputHandler } from './InputHandler.js';
import { UIManager } from '../ui/UIManager.js';
import { assets } from '../utils/Assets.js';
import { Collision } from '../utils/Collision.js';
import { ParticleSystem } from '../utils/Animation.js';
import { Sun } from '../entities/Sun.js';
import { Projectile } from '../entities/Projectile.js';
import { Sunflower } from '../entities/plants/Sunflower.js';
import { Peashooter } from '../entities/plants/Peashooter.js';
import { DoublePeashooter } from '../entities/plants/DoublePeashooter.js';
import { Wallnut } from '../entities/plants/Wallnut.js';
import { IceShooter } from '../entities/plants/IceShooter.js';

export class Game {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.width = canvas.width;
        this.height = canvas.height;
        
        this.grassTop = this.height * 0.3;
        this.cellWidth = this.width / 9;
        this.cellHeight = (this.height - this.grassTop) / 5;
        
        this.running = false;
        this.paused = false;
        this.gameOver = false;
        this.win = false;
        
        this.sun = 50;
        this.score = 0;
        
        this.plants = [];
        this.zombies = [];
        this.projectiles = [];
        this.suns = [];
        
        this.grid = new Grid(5, 9, 0, this.grassTop, this.cellWidth, this.cellHeight);
        this.waveManager = new WaveManager(this.width, this.height, this.grassTop, this.cellHeight);
        this.inputHandler = new InputHandler(canvas);
        this.uiManager = new UIManager(this);
        this.particleSystem = new ParticleSystem();
        
        this.lastTime = 0;
        this.naturalSunTimer = 0;
        this.naturalSunInterval = 10000;
        
        this.plantClasses = {
            sunflower: Sunflower,
            peashooter: Peashooter,
            doublepeashooter: DoublePeashooter,
            wallnut: Wallnut,
            iceshooter: IceShooter
        };
        
        this.plantCosts = {
            sunflower: 50,
            peashooter: 100,
            doublepeashooter: 200,
            wallnut: 50,
            iceshooter: 175
        };
        
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.inputHandler.on('click', (data) => this.handleClick(data.x, data.y));
    }

    handleClick(x, y) {
        if (!this.running || this.paused || this.gameOver) return;
        
        for (let i = this.suns.length - 1; i >= 0; i--) {
            const sun = this.suns[i];
            if (Collision.checkSunCollect(sun, x, y)) {
                this.sun += sun.collect();
                this.particleSystem.emit(sun.x, sun.y, 10, {
                    colors: ['#FFEB3B', '#FFC107', '#FF9800']
                });
                this.updateUI();
                return;
            }
        }
        
        const selectedPlant = this.uiManager.getSelectedPlant();
        if (selectedPlant) {
            const cell = this.grid.getCellAtPosition(x, y);
            if (cell && !this.grid.isCellOccupied(cell.row, cell.col)) {
                const cost = this.plantCosts[selectedPlant];
                if (this.sun >= cost) {
                    this.sun -= cost;
                    const pos = this.grid.getCellPosition(cell.row, cell.col);
                    const PlantClass = this.plantClasses[selectedPlant];
                    const plant = new PlantClass(
                        pos.x,
                        pos.y,
                        this.cellWidth,
                        this.cellHeight,
                        cell.row,
                        cell.col
                    );
                    this.plants.push(plant);
                    this.grid.setCell(cell.row, cell.col, plant);
                    this.particleSystem.emit(pos.x + this.cellWidth / 2, pos.y + this.cellHeight / 2, 8, {
                        colors: ['#8BC34A', '#4CAF50', '#2E7D32']
                    });
                    this.uiManager.clearSelectedPlant();
                    this.updateUI();
                }
            }
        }
    }

    startGame() {
        if (this.running) return;
        
        this.running = true;
        this.paused = false;
        this.gameOver = false;
        this.win = false;
        
        this.waveManager.startGame();
        this.uiManager.onGameStart();
        this.lastTime = performance.now();
        this.gameLoop();
    }

    togglePause() {
        if (!this.running || this.gameOver) return;
        
        this.paused = !this.paused;
        this.uiManager.onGamePause(this.paused);
        
        if (!this.paused) {
            this.lastTime = performance.now();
            this.gameLoop();
        }
    }

    restartGame() {
        this.running = false;
        this.paused = false;
        this.gameOver = false;
        this.win = false;
        
        this.sun = 50;
        this.score = 0;
        
        this.plants = [];
        this.zombies = [];
        this.projectiles = [];
        this.suns = [];
        
        this.grid.clear();
        this.waveManager.reset();
        this.particleSystem.clear();
        this.uiManager.reset();
        
        this.naturalSunTimer = 0;
    }

    gameLoop(currentTime = performance.now()) {
        if (!this.running || this.paused || this.gameOver) return;
        
        const deltaTime = currentTime - this.lastTime;
        this.lastTime = currentTime;
        
        this.update(deltaTime);
        this.render();
        
        requestAnimationFrame((time) => this.gameLoop(time));
    }

    update(deltaTime) {
        this.naturalSunTimer += deltaTime;
        if (this.naturalSunTimer >= this.naturalSunInterval) {
            this.naturalSunTimer = 0;
            this.spawnNaturalSun();
        }
        
        const newZombie = this.waveManager.update(deltaTime);
        if (newZombie) {
            this.zombies.push(newZombie);
        }
        
        this.plants.forEach(plant => plant.update(deltaTime));
        this.zombies.forEach(zombie => zombie.update(deltaTime));
        this.projectiles.forEach(projectile => projectile.update(deltaTime));
        this.suns.forEach(sun => sun.update(deltaTime));
        this.particleSystem.update(deltaTime);
        
        this.handlePlantActions();
        this.handleCollisions();
        this.cleanupEntities();
        this.checkGameState();
        this.updateUI();
    }

    handlePlantActions() {
        this.plants.forEach(plant => {
            if (plant.type === 'sunflower' && plant.canProduceSun()) {
                if (plant.produceSun()) {
                    const sun = new Sun(
                        plant.x + this.cellWidth / 2,
                        plant.y + 10,
                        plant.y + 30
                    );
                    this.suns.push(sun);
                }
            }
            
            if ((plant.type === 'peashooter' || plant.type === 'doublepeashooter' || plant.type === 'iceshooter') && plant.canShoot()) {
                const hasZombieInRow = this.zombies.some(zombie => zombie.row === plant.row && zombie.x > plant.x);
                if (hasZombieInRow) {
                    const shot = plant.shoot();
                    const projX = plant.x + this.cellWidth * 0.7;
                    const projY = plant.y + this.cellHeight / 2 - 8;
                    
                    if (shot.double) {
                        const proj1 = new Projectile(shot.type, projX, projY - 10, 16, 16, plant.row, shot.damage);
                        const proj2 = new Projectile(shot.type, projX, projY + 10, 16, 16, plant.row, shot.damage);
                        if (shot.slow) {
                            proj1.slow = true;
                            proj2.slow = true;
                        }
                        this.projectiles.push(proj1, proj2);
                    } else {
                        const proj = new Projectile(shot.type, projX, projY, 16, 16, plant.row, shot.damage);
                        if (shot.slow) {
                            proj.slow = true;
                        }
                        this.projectiles.push(proj);
                    }
                }
            }
        });
    }

    handleCollisions() {
        this.zombies.forEach(zombie => {
            zombie.attacking = false;
            
            const plant = this.grid.getCell(zombie.row, Math.floor((zombie.x + zombie.width / 2) / this.cellWidth));
            if (plant && Collision.checkZombiePlant(zombie, plant)) {
                zombie.attacking = true;
                if (zombie.canAttack()) {
                    plant.takeDamage(zombie.attack());
                    this.particleSystem.emit(plant.x + this.cellWidth / 2, plant.y + this.cellHeight / 2, 5, {
                        colors: ['#F44336', '#E91E63', '#9C27B0']
                    });
                }
            }
        });
        
        this.projectiles.forEach(projectile => {
            this.zombies.forEach(zombie => {
                if (projectile.alive && zombie.alive && projectile.row === zombie.row) {
                    if (Collision.checkProjectileZombie(projectile, zombie)) {
                        zombie.takeDamage(projectile.damage);
                        projectile.alive = false;
                        
                        if (projectile.slow) {
                            zombie.applySlow(3000);
                        }
                        
                        this.particleSystem.emit(projectile.x, projectile.y, 6, {
                            colors: projectile.slow ? ['#03A9F4', '#0288D1', '#0277BD'] : ['#8BC34A', '#4CAF50', '#2E7D32']
                        });
                        
                        if (!zombie.alive) {
                            this.score += zombie.type === 'buckethead' ? 100 : zombie.type === 'conehead' ? 50 : 25;
                            this.particleSystem.emit(zombie.x + zombie.width / 2, zombie.y + zombie.height / 2, 15, {
                                colors: ['#7CB342', '#689F38', '#558B2F']
                            });
                        }
                    }
                }
            });
        });
    }

    cleanupEntities() {
        this.plants = this.plants.filter(plant => {
            if (!plant.alive) {
                this.grid.removePlant(plant);
                return false;
            }
            return true;
        });
        
        this.zombies = this.zombies.filter(zombie => zombie.alive);
        this.projectiles = this.projectiles.filter(projectile => projectile.alive);
        this.suns = this.suns.filter(sun => sun.alive);
    }

    checkGameState() {
        for (const zombie of this.zombies) {
            if (zombie.x < -zombie.width) {
                this.endGame(false);
                return;
            }
        }
        
        if (this.waveManager.checkWaveComplete(this.zombies.length)) {
            if (this.waveManager.isGameComplete()) {
                this.endGame(true);
            }
        }
    }

    endGame(win) {
        this.gameOver = true;
        this.win = win;
        this.uiManager.onGameOver(win);
    }

    spawnNaturalSun() {
        const x = Math.random() * (this.width - 100) + 50;
        const targetY = this.grassTop + Math.random() * (this.height - this.grassTop - 100) + 50;
        const sun = new Sun(x, 50, targetY);
        this.suns.push(sun);
    }

    updateUI() {
        this.uiManager.updateSunCount(this.sun);
        this.uiManager.updateWaveCount(this.waveManager.getCurrentWave(), this.waveManager.getMaxWaves());
        this.uiManager.updateScore(this.score);
        this.uiManager.updatePlantCards(this.sun);
    }

    render() {
        this.ctx.clearRect(0, 0, this.width, this.height);
        
        assets.drawLawn(this.ctx, this.width, this.height);
        
        this.plants.forEach(plant => plant.draw(this.ctx, assets));
        this.zombies.forEach(zombie => zombie.draw(this.ctx, assets));
        this.projectiles.forEach(projectile => projectile.draw(this.ctx, assets));
        this.suns.forEach(sun => sun.draw(this.ctx, assets));
        
        this.particleSystem.draw(this.ctx);
        
        if (this.paused) {
            this.ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
            this.ctx.fillRect(0, 0, this.width, this.height);
            this.ctx.fillStyle = 'white';
            this.ctx.font = 'bold 48px Arial';
            this.ctx.textAlign = 'center';
            this.ctx.fillText('暂停', this.width / 2, this.height / 2);
        }
    }
}
