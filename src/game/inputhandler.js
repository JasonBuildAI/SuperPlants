export class InputHandler {
    constructor(canvas) {
        this.canvas = canvas;
        this.mouseX = 0;
        this.mouseY = 0;
        this.mouseDown = false;
        this.selectedPlant = null;
        this.listeners = [];
        
        this.init();
    }

    init() {
        this.canvas.addEventListener('mousemove', (e) => this.handleMouseMove(e));
        this.canvas.addEventListener('mousedown', (e) => this.handleMouseDown(e));
        this.canvas.addEventListener('mouseup', (e) => this.handleMouseUp(e));
        this.canvas.addEventListener('click', (e) => this.handleClick(e));
        this.canvas.addEventListener('mouseleave', (e) => this.handleMouseLeave(e));
    }

    handleMouseMove(e) {
        const rect = this.canvas.getBoundingClientRect();
        this.mouseX = e.clientX - rect.left;
        this.mouseY = e.clientY - rect.top;
        this.emit('mousemove', { x: this.mouseX, y: this.mouseY });
    }

    handleMouseDown(e) {
        this.mouseDown = true;
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        this.emit('mousedown', { x, y });
    }

    handleMouseUp(e) {
        this.mouseDown = false;
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        this.emit('mouseup', { x, y });
    }

    handleClick(e) {
        const rect = this.canvas.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        this.emit('click', { x, y });
    }

    handleMouseLeave(e) {
        this.mouseDown = false;
        this.emit('mouseleave');
    }

    on(event, callback) {
        if (!this.listeners[event]) {
            this.listeners[event] = [];
        }
        this.listeners[event].push(callback);
    }

    off(event, callback) {
        if (this.listeners[event]) {
            this.listeners[event] = this.listeners[event].filter(cb => cb !== callback);
        }
    }

    emit(event, data) {
        if (this.listeners[event]) {
            this.listeners[event].forEach(callback => callback(data));
        }
    }

    getMousePosition() {
        return { x: this.mouseX, y: this.mouseY };
    }

    isMouseDown() {
        return this.mouseDown;
    }

    setSelectedPlant(plantType) {
        this.selectedPlant = plantType;
    }

    getSelectedPlant() {
        return this.selectedPlant;
    }

    clearSelectedPlant() {
        this.selectedPlant = null;
    }
}
