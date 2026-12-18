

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

    render(context, image) {
 

context.strokeStyle = "#e74c3c";
context.lineWidth = 2;
context.strokeRect(this.x, this.y, this.width, this.height);



        let player = this.handler.getEntityManager().getPlayer()
        // context.font = "48px sans-serif";
        // context.fillStyle = "red";
        // context.textBaseline = "top";
        // context.fillText("Hello World", this.x, this.y);
        context.drawImage(image,this.x,this.y, player.width*2, player.height*2);
    }
}


export {UIButton}