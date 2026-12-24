import {UIButton} from './ui_button.tsx';

class UIScore extends UIButton {
    constructor(handler: Handler, x:number, y: number, width: number, height: number) {
        super(handler, x, y, width, height);
    }

    tick() {

    }

    render(context) {
        let world = this.handler.getWorld();

        context.strokeStyle = "#474342";
        context.lineWidth = 2;
        context.strokeRect(this.x, this.y, this.width, this.height);



        context.save();
        context.font = "bold 24px sans-serif";
        context.lineJoin = "round"; // Prevents spiky corners on thick strokes
        context.lineWidth = 6;
        context.strokeStyle = "rgba(0, 0, 0, 0.85)";
        context.fillStyle = "#e1ab0aca";
        context.strokeText(`Score :   ${world.score}`, this.x + 20, this.y + 30);
        context.fillText(`Score :   ${world.score}`, this.x + 20, this.y + 30);

        context.strokeText(`Level :   ${world.currentLevel}`, this.x + 20, this.y + 55);
        context.fillText(`Level :   ${world.currentLevel}`, this.x + 20, this.y + 55);
        context.restore();  
    }
}


export {UIScore}