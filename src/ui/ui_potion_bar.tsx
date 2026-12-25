import {UIButton} from './ui_button.tsx';
import {Assets} from '../graphics/assets.tsx';
import {HealthPotion} from '../entities/items/health_potion.tsx';
import {PowerPotion} from '../entities/items/power_potion.tsx';
import {ClearPotion} from '../entities/items/clear_potion.tsx';



class UIPotionBar extends UIButton {


    mouseManager: MouseManager;

    constructor(handler: Handler, x:number, y: number, width: number, height: number) {
        super(handler, x, y, width, height);
        this.init();
    }

    init() {
        this.handler.getMouseManager().addPotionListener(this.mouseListenerHealthPotion.bind(this));
        this.handler.getMouseManager().addPotionListener(this.mouseListenerPowerPotion.bind(this));
        this.handler.getMouseManager().addPotionListener(this.mouseListenerClearPotion.bind(this));
    }

    tick() {
        if (this.handler.getKeyManager().consumeJustPressed("e")) {
            let player = this.handler.getEntityManager().getPlayer();
            let healthPotions = player.inventory.filter((potion) => potion instanceof HealthPotion)
            if (healthPotions[0]) {
                healthPotions[0].use();
            }
        }

        if (this.handler.getKeyManager().consumeJustPressed("r")) {
            let player = this.handler.getEntityManager().getPlayer();
            let powerPotions = player.inventory.filter((potion) => potion instanceof PowerPotion)
            if (powerPotions[0]) {
                powerPotions[0].use();
            }
        }

        if (this.handler.getKeyManager().consumeJustPressed("f")) {
            let player = this.handler.getEntityManager().getPlayer();
            let clearPotions = player.inventory.filter((potion) => potion instanceof ClearPotion)
            if (clearPotions[0]) {
                clearPotions[0].use();
            }
        }

    }

    mouseListenerHealthPotion(mouseManager: MouseManager) {
        if (mouseManager.mouse.x > this.x + 13 && mouseManager.mouse.x < this.x + 65 && 
            mouseManager.mouse.y > this.y + 10 && mouseManager.mouse.y < this.y + 62) {
               
            let player = this.handler.getEntityManager().getPlayer();
            let healthPotions = player.inventory.filter((potion) => potion instanceof HealthPotion)
            if (healthPotions[0]) {
                healthPotions[0].use();
            }
        }
        
    }

    mouseListenerPowerPotion(mouseManager: MouseManager) {
        if (mouseManager.mouse.x > this.x + 78 && mouseManager.mouse.x < this.x + 130 && 
            mouseManager.mouse.y > this.y + 10 && mouseManager.mouse.y < this.y + 62) {
            let player = this.handler.getEntityManager().getPlayer();
            let powerPotions = player.inventory.filter((potion) => potion instanceof PowerPotion)
            if (powerPotions[0]) {
                powerPotions[0].use();
            }
        }
        
    }

     mouseListenerClearPotion(mouseManager: MouseManager) {
        if (mouseManager.mouse.x > this.x + 143 && mouseManager.mouse.x < this.x + 195 && 
            mouseManager.mouse.y > this.y + 10 && mouseManager.mouse.y < this.y + 62) {
               
            let player = this.handler.getEntityManager().getPlayer();
            let clearPotions = player.inventory.filter((potion) => potion instanceof ClearPotion)
            if (clearPotions[0]) {
                clearPotions[0].use();
            }
        }
        
    }

    drawHealthPotion(context) {
        let player = this.handler.getEntityManager().getPlayer();
        let healthPotions = player.inventory.filter((potion) => potion instanceof HealthPotion)

      
        context.drawImage(Assets.healthPotion, 
            this.x + 13 , 
            this.y + 10, 
            52, 
            52); 

        context.strokeText("E", this.x + 20, this.y + 32);
        context.fillText("E", this.x + 20, this.y + 32);
     
        context.strokeText(healthPotions.length, this.x + 42, this.y + 55);
        context.fillText(healthPotions.length, this.x + 42, this.y + 55);
    }

    drawPowerPotion(context) {
        let player = this.handler.getEntityManager().getPlayer();
        let powerPotions = player.inventory.filter((potion) => potion instanceof PowerPotion)

         context.drawImage(Assets.powerPotion, 
            this.x + 78, 
            this.y + 10, 
            52, 
            52); 
        context.strokeText("R", this.x + 88, this.y + 32);
        context.fillText("R", this.x + 88, this.y + 32);

        context.strokeText(powerPotions.length, this.x + 110, this.y + 55);
        context.fillText(powerPotions.length, this.x + 110, this.y + 55);
    }

    drawClearPotion(context) {
         let player = this.handler.getEntityManager().getPlayer();
        let clearPotions = player.inventory.filter((potion) => potion instanceof ClearPotion)


        context.drawImage(Assets.clearPotion, 
            this.x + 143, 
            this.y + 10, 
            52, 
            52); 
        context.strokeText("F", this.x + 150, this.y + 32);
        context.fillText("F", this.x + 150, this.y + 32);

        context.strokeText(clearPotions.length, this.x + 172, this.y + 55);
        context.fillText(clearPotions.length, this.x + 172, this.y + 55);
    }


    render(context) {
        context.strokeStyle = "#474342";
        context.lineWidth = 2;
        context.strokeRect(this.x, this.y, this.width, this.height);

        context.save();
        context.font = "bold 18px sans-serif";
        context.lineJoin = "round"; // Prevents spiky corners on thick strokes
        context.lineWidth = 6;
        context.strokeStyle = "rgba(0, 0, 0, 0.85)";
        context.fillStyle = "#e1ab0aca";

        this.drawHealthPotion(context);
        this.drawPowerPotion(context);
        this.drawClearPotion(context);  

        context.restore();  

    }
}


export {UIPotionBar}