import {Handler} from "./handler";
import { State } from './states/state.tsx';
import { GameState } from './states/game_state.tsx';
import { Images } from './graphics/images.tsx';
import { Assets } from './graphics/assets.tsx';
import { KeyManager } from './input/key_manager.tsx';
import { GameCamera } from './graphics/game_camera.tsx';
import {MouseManager} from './input/mouse_manager.tsx';
import { UI } from './ui/ui.tsx';

class Game {
    canvas: HTMLCanvasElement;
    context: CanvasRenderingContext2D;
    width: number;
    height: number;
    running: boolean = false;
    intervalId: ReturnType<typeof setInterval> | null = null;
    handler: Handler;
    gameState: GameState;
    keyManager: KeyManager;
    mouseManager: MouseManager;
    gameCamera: GameCamera;
    ui: UI;
    isPaused: boolean = true;

    lastFrameTime = 0;
    fpsInterval = 1000 / 60;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
        this.running = false;
        this.init();
        
    }

    init() {
        const canvasEl = document.getElementById("canvas") as HTMLCanvasElement | null;
        if (!canvasEl) {
            throw new Error("Canvas element with id 'canvas' not found.");
        }

        this.canvas = canvasEl;
        // this.canvas.width = this.width;
        // this.canvas.height = this.height;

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
                Assets.init();
                this.start();
                this.pauseGame();
            }

        Images.loadImages(this.context, startFunction);
    }

    start() {
       if(this.running) {
            return;
       }
       this.run();
       this.running = true;       
    }

    stop() {
        if (this.requestAnimationFrameID !== null) {
            cancelAnimationFrame(this.requestAnimationFrameID);
            this.requestAnimationFrameID = null;
        }
        this.running = false;
    }

    restart() {
        if (this.running) {
            return
        } else {
            this.gameState = new GameState(this.handler);
            State.setState(this.gameState);
            this.running = true;
            this.run();
        }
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
        this.keyManager.tick();
        this.mouseManager.tick();
        this.gameState.tick();
        this.ui.tick();
    }

    render() {
        this.context.clearRect(0, 0, this.width, this.height);
        this.context.save();
        this.context.beginPath();
        this.context.rect(0,0, this.width, this.height - Handler.UI_HEIGHT);
        this.context.clip();
        this.gameState.render(this.context);
        this.context.restore();
        this.ui.render(this.context)
    }
}


export { Game };