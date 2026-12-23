import {UIButton} from './ui_button.tsx';


class UIMenuButton extends UIButton {
    constructor(handler: Handler, x:number, y: number, width: number, height: number) {
        super(handler, x, y, width, height);
    }

    tick() {

    }

    render(context) {
      context.strokeStyle = "#474342";
        context.lineWidth = 1;
        context.strokeRect(this.x, this.y, this.width, this.height);

        // let player = this.handler.getEntityManager().getPlayer()
      
        // context.drawImage(Assets.player,this.x + 10, this.y - 5, player.width*1.5, player.height*1.5);
    }
}


export {UIMenuButton}