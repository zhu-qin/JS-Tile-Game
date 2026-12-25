import {Handler} from '../handler.tsx';
import {Assets} from '../graphics/assets.tsx';
import {UIButton} from './ui_button.tsx';
import {UIHealthBar} from './ui_health_bar.tsx';
import {UIMenuButton} from './ui_menu_button.tsx';
import {UIPotionBar} from './ui_potion_bar.tsx';
import {UIScore} from './ui_score.tsx';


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
        let button = new UIButton(this.handler, 0, 730, 70, 70);
            this.addButton(button);
        let healthBar = new UIHealthBar(this.handler, 70, 730, 210, 70);
            this.addButton(healthBar);
        let potionBar = new UIPotionBar(this.handler, 280, 730, 210, 70);
            this.addButton(potionBar);
        let menuButton = new UIMenuButton(this.handler, 490, 730, 100, 70);
            this.addButton(menuButton);
        let score = new UIScore(this.handler, 590, 730, 210, 70);
            this.addButton(score);
        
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

        context.fillStyle = "#b8afad";
        context.fillRect(this.x, this.y, this.width, this.height);
        context.strokeStyle = "#b8afad";
        context.lineWidth = 3;
        context.strokeRect(this.x, this.y, this.width, this.height);
        
        this.buttons.forEach((button) => {
            button.render(context)
        })
    }
}

export {UI}