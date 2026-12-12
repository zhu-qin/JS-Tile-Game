class Game {
    canvas: HTMLCanvasElement | null = null;
    context: CanvasRenderingContext2D | null = null;
    width: number;
    height: number;
    running: boolean = false;
    intervalId: ReturnType<typeof setInterval> | null = null;

    constructor(width: number, height: number) {
        this.width = width;
        this.height = height;
        this.running = false;
    }

    init() {
        this.canvas = document.getElementById("canvas");
        this.canvas.width = this.width;
        this.canvas.height = this.height;
        this.context = canvas.getContext("2d");

    }

    start() {
       if(this.running) {
            return;
       }
       this.init();
       this.running = true;
       this.run();
    }

    stop() {
        if (!this.running) {
            return
        }
        this.running = false
        this.context.clearRect(0, 0, this.width, this.height);
    }

    run() {
        this.intervalId = setInterval(() => {
        if (this.running) {
                this.tick()
                this.render()  
            } else {
                clearInterval(this.intervalId)
            }
        }, 1000/60);
    }

    tick() {

    }

    render() {
        this.context.clearRect(0, 0, this.width, this.height);
        this.context.fillStyle = 'green';
        this.context.fillRect(0, 0, 150, 75);
    }
}


export { Game };