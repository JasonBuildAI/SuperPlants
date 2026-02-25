import { NormalZombie } from '../entities/zombies/NormalZombie.js';
import { ConeheadZombie } from '../entities/zombies/ConeheadZombie.js';
import { BucketheadZombie } from '../entities/zombies/BucketheadZombie.js';

export class WaveManager {
    constructor(gameWidth, gameHeight, grassTop, cellHeight) {
        this.gameWidth = gameWidth;
        this.gameHeight = gameHeight;
        this.grassTop = grassTop;
        this.cellHeight = cellHeight;
        
        this.currentWave = 0;
        this.maxWaves = 10;
        this.zombiesInWave = [];
        this.zombiesSpawned = 0;
        this.zombiesToSpawn = 0;
        this.spawnTimer = 0;
        this.spawnInterval = 5000;
        this.waveStarted = false;
        this.waveComplete = false;
        this.betweenWaves = true;
        this.betweenWaveTimer = 0;
        this.betweenWaveInterval = 15000;
    }

    startGame() {
        this.currentWave = 0;
        this.waveStarted = false;
        this.waveComplete = false;
        this.betweenWaves = true;
        this.betweenWaveTimer = 5000;
    }

    update(deltaTime) {
        if (this.betweenWaves) {
            this.betweenWaveTimer -= deltaTime;
            if (this.betweenWaveTimer <= 0) {
                this.startNextWave();
            }
            return null;
        }

        if (this.zombiesSpawned < this.zombiesToSpawn) {
            this.spawnTimer -= deltaTime;
            if (this.spawnTimer <= 0) {
                this.spawnTimer = this.getRandomSpawnInterval();
                const zombie = this.spawnZombie();
                this.zombiesSpawned++;
                return zombie;
            }
        }

        return null;
    }

    startNextWave() {
        this.currentWave++;
        if (this.currentWave > this.maxWaves) {
            return false;
        }

        this.betweenWaves = false;
        this.waveStarted = true;
        this.waveComplete = false;
        this.zombiesSpawned = 0;
        this.zombiesToSpawn = this.getZombiesForWave(this.currentWave);
        this.spawnTimer = 2000;
        this.spawnInterval = Math.max(1500, 5000 - this.currentWave * 300);
        
        return true;
    }

    getZombiesForWave(wave) {
        return 5 + wave * 2;
    }

    getRandomSpawnInterval() {
        return this.spawnInterval + (Math.random() - 0.5) * 2000;
    }

    spawnZombie() {
        const row = Math.floor(Math.random() * 5);
        const y = this.grassTop + row * this.cellHeight + this.cellHeight / 4;
        const x = this.gameWidth + 50;
        
        const width = 50;
        const height = 80;
        
        let zombie;
        const rand = Math.random();
        
        if (this.currentWave >= 8 && rand < 0.2) {
            zombie = new BucketheadZombie(x, y, width, height, row);
        } else if (this.currentWave >= 4 && rand < 0.4) {
            zombie = new ConeheadZombie(x, y, width, height, row);
        } else {
            zombie = new NormalZombie(x, y, width, height, row);
        }
        
        return zombie;
    }

    checkWaveComplete(zombiesAlive) {
        if (this.waveStarted && this.zombiesSpawned >= this.zombiesToSpawn && zombiesAlive === 0) {
            this.waveComplete = true;
            this.waveStarted = false;
            
            if (this.currentWave < this.maxWaves) {
                this.betweenWaves = true;
                this.betweenWaveTimer = this.betweenWaveInterval;
            }
            
            return true;
        }
        return false;
    }

    isGameComplete() {
        return this.currentWave >= this.maxWaves && this.waveComplete;
    }

    getCurrentWave() {
        return this.currentWave;
    }

    getMaxWaves() {
        return this.maxWaves;
    }

    reset() {
        this.currentWave = 0;
        this.zombiesInWave = [];
        this.zombiesSpawned = 0;
        this.zombiesToSpawn = 0;
        this.spawnTimer = 0;
        this.waveStarted = false;
        this.waveComplete = false;
        this.betweenWaves = true;
        this.betweenWaveTimer = 0;
    }
}
