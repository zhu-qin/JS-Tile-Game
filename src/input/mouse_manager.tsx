import {Tree} from '../entities/static_entities/tree.tsx';

class MouseManager {
    constructor(handler: Handler) {
        this.handler = handler;
        // this.init();
    }

     init() {

        let canvas = this.handler.getCanvas();


        this.mouse = { x: 0, y: 0, clicked: false };

        canvas.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        this.mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
        this.mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);

            let ctx = this.handler.getContext();
    


            ctx.beginPath();
            ctx.arc(this.mouse.x, this.mouse.y, 6, 0, Math.PI * 2); // (x, y, radius, startAngle, endAngle)
            ctx.fillStyle = "red";
            ctx.fill();
                    
        });

        canvas.addEventListener("mousedown", (e) => {

        const tree = new Tree(this.handler, Math.floor(this.mouse.x + this.handler.getGameCamera().xOffSet),
        Math.floor(this.mouse.y + this.handler.getGameCamera().yOffSet));
        this.handler.getEntityManager().addEntity(tree);
        
        if (e.button === 0) this.mouse.clicked = true; // Left click only


        this.handler.getEntityManager().entities.forEach((e) => {
            console.log(`{${Math.floor(e.x)}, ${Math.floor(e.y)}}`);
        })    



        });
    }

    tick() {

    }
}


export {MouseManager}