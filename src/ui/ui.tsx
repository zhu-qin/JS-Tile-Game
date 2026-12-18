import {Handler} from '../handler.tsx';
import {Assets} from '../graphics/assets.tsx';
import {UIButton} from './ui_button.tsx';

class UI {

    buttons: UIButton[] = [];

    constructor(handler: Handler) {
        this.handler = handler;
        this.x = 0;
        this.y = Handler.GAME_HEIGHT - Handler.UI_HEIGHT;
        this.width = Handler.GAME_WIDTH;
        this.height = Handler.UI_HEIGHT;
        this.createButtons();
    }

    createButtons() {
        for (let i = 0; i < 8; i++) {
            let button = new UIButton(this.handler, i*100, 700, 100, 100)
            this.addButton(button);
        }
    }

    addButton(button: UIButton) {
        this.buttons.push(button);
    }

    tick() {
        this.buttons.forEach((button) => {
            button.tick()
        })
    }

    render(context) {
        this.buttons.forEach((button) => {
            button.render(context, Assets.player)
        })



        let player = this.handler.getEntityManager().getPlayer()
        // context.font = "48px sans-serif";
        // context.fillStyle = "red";
        // context.textBaseline = "top";
        // context.fillText("Hello World", this.x, this.y);
        context.drawImage(Assets.player,this.x,this.y, player.width*2, player.height*2);
    }
}

export {UI}