import { Handler } from '../handler.tsx';

class KeyManager {
    keys: Record<string, boolean> = {};
    direction: Record<string, boolean> = {};
    isFiring: boolean = false;
    handler: Handler;
    justPressed: Set<string> = new Set();
    private controller = new AbortController();

    constructor(handler: Handler) {
        this.handler = handler;
        this.init();
    }

    init() {
        const { signal } = this.controller;

        window.addEventListener('keydown', (event) => {
            if (!this.handler.getEntityManager().getPlayer().active) {
                return
            }

            const tag = (event.target as HTMLElement)?.tagName;
            if (event.key === " " && tag !== "INPUT" && tag !== "TEXTAREA") {
                event.preventDefault();
            }

            const key = event.key.toLowerCase();

            if (!event.repeat) {
                this.justPressed.add(key);
            }

            this.keys[key] = true;
        }, { signal });

        window.addEventListener('keyup', (event) => {
            if (!this.handler.getEntityManager().getPlayer().active) {
                return
            }
            
            const tag = (event.target as HTMLElement)?.tagName;
            if (event.key === " " && tag !== "INPUT" && tag !== "TEXTAREA") {
                event.preventDefault();
            }

            const key = event.key.toLowerCase();
            this.keys[key] = false;
        }, { signal });

        window.addEventListener("blur", () => {
            this.reset();
        }, { signal });

        document.addEventListener("visibilitychange", () => {
            if (document.hidden) {
                this.reset();
            }
        }, { signal });
    }

    // Runs at the START of Game.tick()
    tick() {
        this.isFiring = Boolean(this.keys[" "]);

        this.direction["up"] = Boolean(this.keys["w"]);
        this.direction["down"] = Boolean(this.keys["s"]);
        this.direction["left"] = Boolean(this.keys["a"]);
        this.direction["right"] = Boolean(this.keys["d"]);
    }

    // Runs at the VERY END of Game.tick() after ui.tick() and gameState.tick()
    endFrame() {
        this.justPressed.clear();
    }

    reset() {
        this.keys = {};
        this.justPressed.clear();
    }

    destroy() {
        this.reset();
        this.controller.abort();
    }

    consumeJustPressed(key: string): boolean {
        const normalized = key.toLowerCase();

        if (this.justPressed.has(normalized)) {
            this.justPressed.delete(normalized);
            return true;
        }
        return false;
    }

    getDirection() {
        return this.direction;
    }

    render(context: CanvasRenderingContext2D) {}
}

export { KeyManager };