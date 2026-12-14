

class Rectangle {
    constructor(x: number, y: number, width:number, height: number) {
        this.x = x;
        this.y = y;
        this.width = width;
        this.height = height;
    }

    intersects(rectangle: Rectangle) {
        if (this.x + this.width > rectangle.x && rectangle.x + rectangle.width > this.x) {
            if (this.y + this.height > rectangle.y && rectangle.y + rectangle.height > this.y) {
                return true;
            }
        }


        return false;
    }
}


export {Rectangle}