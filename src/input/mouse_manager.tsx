class MouseManager {

    potionListeners: Function[] = [];
    constructor(handler: Handler) {
        this.handler = handler;
        this.init();
    }

     init() {

        let canvas = this.handler.getCanvas();


        this.mouse = { x: 0, y: 0, clicked: false };

        canvas.addEventListener("mousemove", (e) => {
        const rect = canvas.getBoundingClientRect();
        this.mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
        this.mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
                    
        });

        canvas.addEventListener("mousedown", (e) => {
             const rect = canvas.getBoundingClientRect();
             this.mouse.x = (e.clientX - rect.left) * (canvas.width / rect.width);
             this.mouse.y = (e.clientY - rect.top) * (canvas.height / rect.height);
             this.mouse.clicked = true;
         
             if (this.handler.getGame().running) {
                this.potionListeners.forEach((listener) => {
                    listener(this);
                })
             }    
            
        });


    }

    addPotionListener(listener) {
        this.potionListeners.push(listener);
    }

    tick() {

    }
}


export {MouseManager}