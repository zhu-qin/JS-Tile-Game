import {UIButton} from './ui_button.tsx';


class UIHealthBar extends UIButton {
    constructor(handler: Handler, x:number, y: number, width: number, height: number) {
        super(handler, x, y, width, height);
    }

    tick() {

    }

    render(context) {
        let player = this.handler.getEntityManager().getPlayer();


        context.strokeStyle = "#474342";
        context.lineWidth = 2;
        context.strokeRect(this.x, this.y, this.width, this.height);


        context.fillStyle = "#0f52cffc";
        context.fillRect(
            this.x + 10, 
            this.y + 20, 
            (player.health/30)*190,
             30);

        context.strokeStyle = "#0f52cffc";
        context.lineWidth = 1;
        context.strokeRect(this.x + 10, 
            this.y + 20, 
            190,
             30);
    }
}


export {UIHealthBar}