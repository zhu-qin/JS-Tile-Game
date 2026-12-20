class Animation {

    lastFrame: Image = null;
    timer: number = 0;
    index: number = 0;
    timeToTick = 100;
    currentFrame: Image = null;

    constructor(speed: number, animationFrames: Image[]) {
        this.speed = speed;
        this.animationFrames = animationFrames;
    }

    tick() {
        this.timer += this.speed;
        if (this.timer > this.timeToTick) {
            this.index += 1;
            this.timer = 0;
        }
        if (this.index >= this.animationFrames.length) {
            this.index = 0;
        }
    }

    getCurrentFrame(): Image {
        this.lastFrame = this.animationFrames[this.index];
        this.currentFrame = this.animationFrames[this.index];
        return this.currentFrame;
    }

    getLastFrame(): Image {
        return this.lastFrame;
    }
}

export {Animation}