import {UIButton} from './ui_button.tsx';
import {Player} from '../entities/creatures/player.tsx';



class UIMenuButton extends UIButton {

    menuObject: Record<string, number> = {
            x: 200,
            y: 200,
            width: 400,
            height: 400
        }


    constructor(handler: Handler, x:number, y: number, width: number, height: number) {
        super(handler, x, y, width, height);
        this.init();
    }

    init() {
        this.handler.getMouseManager().addMenuListener(this.mouseListenerMenu.bind(this));
        this.handler.getMouseManager().addMenuListener(this.continueButtonListener.bind(this));
        this.handler.getMouseManager().addMenuListener(this.restartButtonListener.bind(this));
        this.handler.getMouseManager().addMenuListener(this.playGameButtonListener.bind(this));
    }

    showMenu(context) {

        let game = this.handler.getGame();
        context.fillStyle = "#b8afad";
        context.fillRect(this.menuObject.x, this.menuObject.y, this.menuObject.width, this.menuObject.height);
        context.strokeStyle = "#474342";
        context.lineWidth = 3;
        context.strokeRect(this.menuObject.x, this.menuObject.y, this.menuObject.width, this.menuObject.height);

        context.save();
        context.font = "30px sans-serif";
        context.lineJoin = "round"; // Prevents spiky corners on thick strokes
        context.lineWidth = 6;
        context.strokeStyle = "rgba(0, 0, 0, 0.85)";
        context.fillStyle = "#e1ab0aca";
        context.strokeText("Blaze Fury", this.menuObject.x + 120, this.menuObject.y + 30);
        context.fillText("Blaze Fury", this.menuObject.x + 120, this.menuObject.y + 30);


        let lines = [
            `Command your hero and shoot down your enemies.`,
            `Use WASD to move and Spacebar to shoot.`,
            `Use E or click blue potion icon to heal.`,
            `Use R or click green potion icon to power up.`,
            `Use F or click yellow potion icon to clear enemies.`,
        ]

        lines.forEach((line, index) => {
             context.font = "16px sans-serif";
             context.strokeText(line, this.menuObject.x + 10, this.menuObject.y + 70 + index*20);
            context.fillText(line, this.menuObject.x + 10, this.menuObject.y + 70 + index*20);
        })

        if (!this.handler.getEntityManager().getPlayer().active) {

            context.font = "20px sans-serif";
            context.strokeText("You have died.", this.menuObject.x + 10, this.menuObject.y + 200);
            context.fillText("You have died.", this.menuObject.x + 10, this.menuObject.y + 200);
            this.continueButton(context);
            this.restartButton(context);
            
        } else {
            this.playGameButton(context);
        }
    

        context.restore();  
    }

    mouseListenerMenu(mouseManager: MouseManager) {
        if (mouseManager.mouse.x > this.x + 10 && mouseManager.mouse.x < this.x + 90 &&
            mouseManager.mouse.y > this.y + 15 && mouseManager.mouse.y < this.y + 55
        ) {
            if (!this.handler.getGame().running) {
                this.handler.getGame().unPauseGame();
            } else {
                this.handler.getGame().pauseGame();
            }
        }
    }

    continueButtonListener(mouseManager: MouseManager) {
        if (this.handler.getGame().running || this.handler.getEntityManager().getPlayer().active) {
            return
        }

        if (mouseManager.mouse.x > this.menuObject.x + 30 && mouseManager.mouse.x < this.menuObject.x + 180 &&
            mouseManager.mouse.y > this.menuObject.y + 230 && mouseManager.mouse.y < this.menuObject.y + 270
        ) {
            if (!this.handler.getGame().running) {
                let player = this.handler.getEntityManager().getPlayer()
                
                player.health = Player.maxHealth;
                player.active = true;
                player.x = 200;
                player.y = 200;
                player.invulnerability = 200;

                this.handler.getEntityManager().addPlayer(player)
                this.handler.getGame().unPauseGame();
            } 
        }
    }

    continueButton(context) {
            context.fillStyle = "#ffffff";
            context.fillRect(this.menuObject.x + 30, this.menuObject.y + 230, 150, 40);
            context.strokeStyle = "#474342";
            context.lineWidth = 2;
            context.strokeRect(this.menuObject.x + 30, this.menuObject.y + 230, 150, 40);

            context.font = "bold 24px sans-serif";
            context.lineJoin = "round"; // Prevents spiky corners on thick strokes
            context.lineWidth = 6;
            context.strokeStyle = "rgba(0, 0, 0, 0.85)";
            context.fillStyle = "#e1ab0aca";
            context.strokeText("Continue", this.menuObject.x + 50, this.menuObject.y + 260);
            context.fillText("Continue", this.menuObject.x + 50, this.menuObject.y + 260);
    }

    restartButton(context) {
            context.fillStyle = "#ffffff";
            context.fillRect(this.menuObject.x + 200, this.menuObject.y + 230, 150, 40);
            context.strokeStyle = "#474342";
            context.lineWidth = 2;
            context.strokeRect(this.menuObject.x + 200, this.menuObject.y + 230, 150, 40);

            context.font = "bold 24px sans-serif";
            context.lineJoin = "round"; // Prevents spiky corners on thick strokes
            context.lineWidth = 6;
            context.strokeStyle = "rgba(0, 0, 0, 0.85)";
            context.fillStyle = "#e1ab0aca";
            context.strokeText("Restart", this.menuObject.x + 230, this.menuObject.y + 260);
            context.fillText("Restart", this.menuObject.x + 230, this.menuObject.y + 260);
    }

    restartButtonListener(mouseManager: MouseManager) {
        if (this.handler.getGame().running || this.handler.getEntityManager().getPlayer().active) {
            return
        }

        if (mouseManager.mouse.x > this.menuObject.x + 200 && mouseManager.mouse.x < this.menuObject.x + 350 &&
            mouseManager.mouse.y > this.menuObject.y + 230 && mouseManager.mouse.y < this.menuObject.y + 270
        ) {
            if (!this.handler.getGame().running) {
                this.handler.getWorld().resetToLevelOne();
                this.handler.getGame().restart();
            } 
        }
    }

    playGameButton(context) {
            context.fillStyle = "#ffffff";
            context.fillRect(this.menuObject.x + 30, this.menuObject.y + 230, 150, 40);
            context.strokeStyle = "#474342";
            context.lineWidth = 2;
            context.strokeRect(this.menuObject.x + 30, this.menuObject.y + 230, 150, 40);

            context.font = "bold 24px sans-serif";
            context.lineJoin = "round"; // Prevents spiky corners on thick strokes
            context.lineWidth = 6;
            context.strokeStyle = "rgba(0, 0, 0, 0.85)";
            context.fillStyle = "#e1ab0aca";
            context.strokeText("Play Game", this.menuObject.x + 45, this.menuObject.y + 260);
            context.fillText("Play Game", this.menuObject.x + 45, this.menuObject.y + 260);
    }

    playGameButtonListener(mouseManager: MouseManager) {
        if (this.handler.getGame().running) {
            return
        }

        if (mouseManager.mouse.x > this.menuObject.x + 30 && mouseManager.mouse.x < this.menuObject.x + 180 &&
            mouseManager.mouse.y > this.menuObject.y + 230 && mouseManager.mouse.y < this.menuObject.y + 270
        ) {
            if (!this.handler.getGame().running) {
                this.handler.getGame().unPauseGame();
            } 
        }

    }

    tick() {

    }


    render(context) {
        if (!this.handler.getGame().running) {
            this.showMenu(context)
        }
        
        context.strokeStyle = "#474342";
        context.lineWidth = 2;
        context.strokeRect(this.x, this.y, this.width, this.height);
        context.fillStyle = "#ffffff";
        context.fillRect(this.x + 10, this.y + 15, this.width - 20, 40);
        context.strokeRect(this.x + 10, this.y + 15, this.width - 20, 40);

        context.save();
        context.font = "bold 24px sans-serif";
        context.lineJoin = "round"; // Prevents spiky corners on thick strokes
        context.lineWidth = 6;
        context.strokeStyle = "rgba(0, 0, 0, 0.85)";
        context.fillStyle = "#e1ab0aca";
        context.strokeText("Menu", this.x + 20, this.y + 45);
        context.fillText("Menu", this.x + 20, this.y + 45);
        context.restore();  
    }
}


export {UIMenuButton}