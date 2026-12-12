import {Images} from './images.tsx';

const Assets = {
    init: function() {
        Assets.player = Assets.crop(Images.player,0, 0, 165, 240)
    },

    crop: function(image: Image, x: number, y: number, width: number, height: number): Image {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d')!;
            canvas.width = width;
            canvas.height = height;
        ctx.drawImage(image, x, y, width, height, 0, 0, width, height);

        const croppedImage = new Image();
        croppedImage.src = canvas.toDataURL('image/png');
        return croppedImage;
    }
}

export { Assets }