import { Handler } from "./handler";
import { State } from './states/state.tsx';
import { GameState } from './states/game_state.tsx';
import { Images } from './graphics/images.tsx';
import { Assets } from './graphics/assets.tsx';
import { KeyManager } from './input/key_manager.tsx';
import { GameCamera } from './graphics/game_camera.tsx';
import { MouseManager } from './input/mouse_manager.tsx';
import { UI } from './ui/ui.tsx';

class Game {
    canvas: HTMLCanvasElement;
    context: CanvasRenderingContext2D;
    width: number;
    height: number;
    running: boolean = false;
    destroyed: boolean = false;
    requestAnimationFrameID: number | null = null;
    handler: Handler;
    gameState: GameState;
    keyManager: KeyManager;
    mouseManager: MouseManager;
    gameCamera: GameCamera;
    ui: UI;
    isPaused: boolean = true;

    lastFrameTime = 0;
    fpsInterval = 1000 / 60;

    constructor(width: number, height: number, canvas: HTMLCanvasElement) {
        this.width = width;
        this.height = height;
        this.canvas = canvas;
        this.init();
    }

    init() {
        if (!this.canvas) {
            throw new Error("Canvas element not found.");
        }

        const ctx = this.canvas.getContext("2d");
        if (!ctx) {
            throw new Error("Could not initialize 2D context.");
        }
        ctx.reset();
        this.context = ctx;
        this.handler = new Handler(this);
        this.gameCamera = new GameCamera(this.handler, 0, 0);
        this.keyManager = new KeyManager(this.handler);
        this.mouseManager = new MouseManager(this.handler);
        this.gameState = new GameState(this.handler);
        this.ui = new UI(this.handler);

        State.setState(this.gameState);

        const startFunction = () => {
            // Abort if React unmounted this instance while images were still loading
            if (this.destroyed) return;

            Assets.init();
            this.start();
            this.pauseGame();
        };

        Images.loadImages(this.context, startFunction);
    }

    start() {
        if (this.running || this.destroyed) {
            return;
        }
        this.run();
    }

    stop() {
        if (this.requestAnimationFrameID !== null) {
            cancelAnimationFrame(this.requestAnimationFrameID);
            this.requestAnimationFrameID = null;
        }
        this.running = false;
    }

    // Call this inside your React useEffect cleanup function
    destroy() {
        this.destroyed = true;
        this.stop();
        this.keyManager.destroy();
        // If MouseManager attaches window/canvas listeners, call this.mouseManager.destroy() here too
    }

    restart() {
        if (this.running) {
            return;
        }
        this.gameState = new GameState(this.handler);
        State.setState(this.gameState);
        this.run();
    }

    pauseGame() {
        this.running = false;
    }

    unPauseGame() {
        this.running = true;
    }

    run() {
        this.stop();
        this.running = true;

        const loop = (timestamp: number) => {
            if (this.destroyed) return;
            this.requestAnimationFrameID = requestAnimationFrame(loop);

            const elapsed = timestamp - this.lastFrameTime;
            if (elapsed < this.fpsInterval) return;

            this.lastFrameTime = timestamp - (elapsed % this.fpsInterval);

            if (this.running) {
                this.tick();
            }
            this.render();
        };

        this.lastFrameTime = performance.now();
        this.requestAnimationFrameID = requestAnimationFrame(loop);
    }

    tick() {
        this.keyManager.tick();     // 1. Update held direction/firing states
        this.mouseManager.tick();   // 2. Update mouse state
        this.ui.tick();             // 3. UI consumes single-press keys first
        this.gameState.tick();      // 4. Game world consumes remaining keys
        this.keyManager.endFrame(); // 5. Clear unconsumed justPressed keys last
    }

    render() {
        this.context.clearRect(0, 0, this.width, this.height);
        this.context.save();
        this.context.beginPath();
        this.context.rect(0, 0, this.width, this.height - Handler.UI_HEIGHT);
        this.context.clip();
        this.gameState.render(this.context);
        this.context.restore();
        this.ui.render(this.context);
    }
}

export { Game };