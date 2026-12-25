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
] as const;

// Lets Vite bundle and resolve all PNGs in src/assets automatically
const assetModules = import.meta.glob('../assets/*.png', { eager: true, import: 'default' }) as Record<string, string>;

const Images: Record<string, any> = {
    loadImages: async function(context: CanvasRenderingContext2D, startFunction: () => void) {
        context.fillText("LOADING...", 350, 300);

        const promises = imageFiles.map((imageName) => {
            return new Promise<void>((resolve, reject) => {
                // Skip reloading if already cached from a previous mount
                if (Images[imageName]) {
                    resolve();
                    return;
                }

                const img = new Image();
                img.onload = () => {
                    Images[imageName] = img;
                    resolve();
                };
                img.onerror = () => reject(new Error(`Failed to load image: ${imageName}.png`));
                img.src = assetModules[`../assets/${imageName}.png`];
            });
        });

        await Promise.all(promises);
        startFunction();
    }
};

export { Images };