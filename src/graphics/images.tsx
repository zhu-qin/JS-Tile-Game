const imageFiles = [
    'player',
    'tiles',
    'tree',
    'enemy',
    'explosion',
    'spinning_rock',
    'death_animation',
    'green_grass',
    'rock_tile',
    'potions'
]


const Images = {
  loading: 0,
  loadImages: function(context, startFunction) {
    Images.loading = 0;
    imageFiles.forEach((imageName) => {
   
      let img = new Image();

      img.onload = function () {
        Images[imageName] = img;
        Images.loading += 1;
        context.fillText("LOADING...", 350, 300);
        if (Images.loading >= imageFiles.length) {
          startFunction()
        }
      };
      img.src = `src/assets/${imageName}.png`;
    });
  }
};


export { Images }