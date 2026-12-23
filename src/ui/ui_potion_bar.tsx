import {UIButton} from './ui_button.tsx';
import {Assets} from '../graphics/assets.tsx';
import {HealthPotion} from '../entities/items/health_potion.tsx';



class UIPotionBar extends UIButton {

    mouseManager: MouseManager;

    constructor(handler: Handler, x:number, y: number, width: number, height: number) {
        super(handler, x, y, width, height);
        this.init();
    }

    init() {
        // this.mouseManager = this.handler.getMouseManager();
        this.handler.getMouseManager().addListener(this.mouseListener.bind(this));
    }

    tick() {

    }

    mouseListener(mouseManager: MouseManager) {
        if (mouseManager.mouse.x > this.x + 10 && mouseManager.mouse.x < this.x + 62 && 
            mouseManager.mouse.y > this.y +10 && mouseManager.mouse.y < this.y + 62) {
           
            let player = this.handler.getEntityManager().getPlayer();
            let healthPotions = player.inventory.filter((potion) => potion instanceof HealthPotion)
            if (healthPotions[0]) {
                healthPotions[0].use();
            }
        }
        
    }

    render(context) {

        let player = this.handler.getEntityManager().getPlayer();


        context.strokeStyle = "#474342";
        context.lineWidth = 2;
        context.strokeRect(this.x, this.y, this.width, this.height);

        let healthPotions = player.inventory.filter((potion) => potion instanceof HealthPotion)

        context.drawImage(Assets.healthPotion, 
            this.x + 10 , 
            this.y + 10, 
            52, 
            52); 


            context.save();
            context.font = "bold 24px sans-serif";
            context.lineJoin = "round"; // Prevents spiky corners on thick strokes
            context.lineWidth = 6;

            // 1. Draw the outline first
            context.strokeStyle = "rgba(0, 0, 0, 0.85)";
            context.strokeText(healthPotions.length, this.x + 42, this.y + 55);

            // 2. Fill the inner text second
            context.fillStyle = "#e1ab0aca";
            context.fillText(healthPotions.length, this.x + 42, this.y + 55);
            context.restore();    

        // context.font = "bold 24px Arial";
        // context.fillStyle = "#e1ab0aca";

        context.fillText(healthPotions.length, this.x + 44, this.y + 55);    




    }
}


export {UIPotionBar}