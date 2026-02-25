export class Grid {
    constructor(rows, cols, offsetX, offsetY, cellWidth, cellHeight) {
        this.rows = rows;
        this.cols = cols;
        this.offsetX = offsetX;
        this.offsetY = offsetY;
        this.cellWidth = cellWidth;
        this.cellHeight = cellHeight;
        this.grid = [];
        
        this.init();
    }

    init() {
        for (let row = 0; row < this.rows; row++) {
            this.grid[row] = [];
            for (let col = 0; col < this.cols; col++) {
                this.grid[row][col] = null;
            }
        }
    }

    getCell(row, col) {
        if (row >= 0 && row < this.rows && col >= 0 && col < this.cols) {
            return this.grid[row][col];
        }
        return null;
    }

    setCell(row, col, plant) {
        if (row >= 0 && row < this.rows && col >= 0 && col < this.cols) {
            this.grid[row][col] = plant;
            return true;
        }
        return false;
    }

    clearCell(row, col) {
        if (row >= 0 && row < this.rows && col >= 0 && col < this.cols) {
            this.grid[row][col] = null;
            return true;
        }
        return false;
    }

    isCellOccupied(row, col) {
        return this.getCell(row, col) !== null;
    }

    getCellPosition(row, col) {
        return {
            x: this.offsetX + col * this.cellWidth,
            y: this.offsetY + row * this.cellHeight
        };
    }

    getCellAtPosition(x, y) {
        const col = Math.floor((x - this.offsetX) / this.cellWidth);
        const row = Math.floor((y - this.offsetY) / this.cellHeight);
        
        if (row >= 0 && row < this.rows && col >= 0 && col < this.cols) {
            return { row, col };
        }
        return null;
    }

    hasZombieInRow(row, plants) {
        return plants.some(plant => plant.row === row);
    }

    removePlant(plant) {
        return this.clearCell(plant.row, plant.col);
    }

    clear() {
        this.init();
    }
}
