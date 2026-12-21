import {Assets} from '../graphics/assets.tsx';

class UIButton {
    constructor(handler: Handler, x:number, y: number, width: number, height: number) {
        this.handler = handler;
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }

    tick() {

    }

    render(context) {
 

        context.strokeStyle = "#474342";
        context.lineWidth = 2;
        context.strokeRect(this.x, this.y, this.width, this.height);

        let player = this.handler.getEntityManager().getPlayer()
        // context.font = "48px sans-serif";
        // context.fillStyle = "red";
        // context.textBaseline = "top";
        // context.fillText("Hello World", this.x, this.y);
        context.drawImage(Assets.player,this.x + 10, this.y - 5, player.width*1.5, player.height*1.5);
    }
}


export {UIButton}