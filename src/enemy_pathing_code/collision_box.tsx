import {Tile} from '../tiles/tile.tsx';
import {StaticEntity} from '../entities/static_entities/static_entity.tsx';

class CollisionBox {

    collisionGrid: number[][];
    collisionGridWidth: number;
    collisionWidthHeight: number;

    constructor(handler: Handler) {
        this.handler = handler;
        this.createGrid();
        this.findPaddingBoxes();
        // this.getPaddingForStaticEntities();
    }

    createGrid() {
     
        this.collisionGridWidth = this.handler.getWorld().gameWidth*6;
        this.collisionGridHeight = this.handler.getWorld().gameHeight*6;


        this.collisionGrid = Array.from({ length: this.collisionGridWidth }, () =>
            Array.from({ length: this.collisionGridHeight }, () => 0)
        );

        let worldGrid = this.handler.getWorld().grid

        for (let y = 0; y < this.handler.getWorld().gameHeight; y ++) {
           for (let x = 0; x < this.handler.getWorld().gameWidth; x++) {
                let tileValue = worldGrid[x][y];
                this.fillGridWithTileValue(x,y,tileValue);
            }
        }
    }

    fillGridWithTileValue(x, y, tileValue) {    
        for (let i = 0; i < 6; i++) {
            for (let j = 0; j < 6; j++) {
                this.collisionGrid[i + x*6][j + y*6] = tileValue;
            }
        }
    } 

    findPaddingBoxes() {
           for (let y = 0; y < this.collisionGridHeight; y ++) {
            for (let x = 0; x < this.collisionGridWidth; x ++) {
                    if (this.collisionGrid[x][y] === 1) {
                        this.addPaddingBoxes(x,y);
                    }
                    
            }
        }
    }

    addPaddingBoxes(x, y) {

        for(let i = -2; i < 3; i ++) {
            for (let j = -2; j < 3; j ++) {
                let bounds = x + i >= 0 && j + y >= 0 &&
                x+i < this.collisionGridWidth && j + y < this.collisionGridHeight

                if (bounds) {
                    if(this.collisionGrid[x+i][y+j] === 0) {
                       this.collisionGrid[x+i][y+j] = 2; 
                    }
                }
            }

        }

    }

    getPaddingForStaticEntities() {
        let entities = this.handler.getEntityManager().entities;
        entities.forEach((entity) => {
            if (entity instanceof StaticEntity) {
                this.getPaddingForStaticEntity(entity)
            }
        })
    }

    getPaddingForStaticEntity(entity) {
     
        let xStart = Math.floor((entity.x + entity.bounds.x - 16)/(Tile.TILE_WIDTH/6));
        let xEnd = Math.ceil((entity.x + entity.bounds.x + entity.bounds.width + 16)/(Tile.TILE_WIDTH/6));

        let yStart = Math.floor((entity.y + entity.bounds.y - 16 )/(Tile.TILE_HEIGHT/6));
        let yEnd = Math.ceil((entity.y + entity.bounds.y + entity.bounds.height + 16)/(Tile.TILE_HEIGHT/6));
        
        for(let x = xStart; x<xEnd; x++) {
            for (let y = yStart; y < yEnd; y++) {

                if (this.collisionGrid[x][y] === 0) {
                
                   this.collisionGrid[x][y] = 2; 
                }
            }
        }
    }


    tick() {
        this.getPaddingForStaticEntities();
    }

    render(context) {
        for (let y = 0; y < this.collisionGridHeight; y ++) {
            for (let x = 0; x < this.collisionGridWidth; x ++) {
                    if (this.collisionGrid[x][y] === 1) {
                        context.strokeStyle = 'red'; 
                        context.strokeRect(x*8 - this.handler.getGameCamera().xOffSet, y*8 - this.handler.getGameCamera().yOffSet , Tile.TILE_WIDTH/6, Tile.TILE_HEIGHT/6);
                    }
                    if (this.collisionGrid[x][y] === 2) {
                        context.strokeStyle = 'blue'; 
                        context.strokeRect(x*8 - this.handler.getGameCamera().xOffSet,  y*8 - this.handler.getGameCamera().yOffSet, Tile.TILE_WIDTH/6, Tile.TILE_HEIGHT/6);
                    } 

                     if (this.collisionGrid[x][y] === 3) {
                        context.strokeStyle = 'green'; 
                        context.strokeRect(x*8 - this.handler.getGameCamera().xOffSet,  y*8 - this.handler.getGameCamera().yOffSet, Tile.TILE_WIDTH/6, Tile.TILE_HEIGHT/6);
                        this.collisionGrid[x][y] = 0;
                    } 
            }
        }

        if (this.debugStart) {
            context.fillStyle = "orange"; // Where A* starts
            context.fillRect(this.debugStart.x * 8 - this.handler.getGameCamera().xOffSet, this.debugStart.y * 8 - this.handler.getGameCamera().yOffSet, 8, 8);
            }
            if (this.debugTarget) {
            context.fillStyle = "purple"; // Where A* is trying to go
            context.fillRect(this.debugTarget.x * 8 - this.handler.getGameCamera().xOffSet, this.debugTarget.y * 8 - this.handler.getGameCamera().yOffSet, 8, 8);
            }
        
    }

findPathFromEntityToPlayer(entity) {
    // Use the center (+ 16) for both start and goal
    let firstCubeX = Math.floor((entity.x + 16) / (Tile.TILE_WIDTH / 6));
    let firstCubeY = Math.floor((entity.y + 16) / (Tile.TILE_HEIGHT / 6));
    
    let player = this.handler.getEntityManager().getPlayer();
    let destinationCubeX = Math.floor((player.x + 16) / (Tile.TILE_WIDTH / 6));
    let destinationCubeY = Math.floor((player.y + 16) / (Tile.TILE_HEIGHT / 6));

    let start = { x: firstCubeX, y: firstCubeY };
    let goal = { x: destinationCubeX, y: destinationCubeY };

    let targetCell = this.getNearestWalkableCell(this.collisionGrid, goal, 12);
    let startCell = this.getNearestWalkableCell(this.collisionGrid, start, 12);


    // console.log(
    //     "goal val:", this.collisionGrid[goal.x]?.[goal.y],
    //     "targetCell val:", this.collisionGrid[targetCell.x]?.[targetCell.y],
    //     "same?", goal.x === targetCell.x && goal.y === targetCell.y
    //     );

    this.debugStart = startCell;
    this.debugTarget = targetCell;

    if (!startCell || !targetCell) return [];

    let path = this.aStar2(this.collisionGrid, startCell, targetCell);

    this.drawPathToCollisionGrid(path);

    return this.toPixelWaypoints(path, 8);
}

drawPathToCollisionGrid(path) {
        path.forEach((cell) => {
            this.collisionGrid[cell.x][cell.y] = 3;
        })
}

aStar2(grid, start, goal) {
  const cols = grid.length;
  const rows = grid[0].length;

  const openSet = [];
  const closedSet = new Set();
  const key = (x, y) => `${x},${y}`;

  // 1. Octile distance heuristic (accurate for 8-directional movement)
  const heuristic = (a, b) => {
    const dx = Math.abs(a.x - b.x);
    const dy = Math.abs(a.y - b.y);
    return (dx + dy) + (Math.SQRT2 - 2) * Math.min(dx, dy);
  };

  const isWalkable = (x, y) => {
   
    let inbounds = x >= 0 && x < cols && y >= 0 && y < rows

    if (inbounds && grid[x][y] === 0) {
        return true;
    }

    if (inbounds && grid[x][y] === 3) {
        return true;
    }

    return false;

  }



  openSet.push({
    x: start.x,
    y: start.y,
    g: 0,
    h: heuristic(start, goal),
    f: heuristic(start, goal),
    parent: null,
  });

  // 2. Include all 8 directions with exact step cost (1 for cardinal, √2 for diagonal)
  const directions = [
    { dx: 0, dy: -1, cost: 1 },          // Up
    { dx: 0, dy: 1, cost: 1 },           // Down
    { dx: -1, dy: 0, cost: 1 },          // Left
    { dx: 1, dy: 0, cost: 1 },           // Right
    { dx: -1, dy: -1, cost: Math.SQRT2 }, // Up-Left
    { dx: 1, dy: -1, cost: Math.SQRT2 },  // Up-Right
    { dx: -1, dy: 1, cost: Math.SQRT2 },  // Down-Left
    { dx: 1, dy: 1, cost: Math.SQRT2 },   // Down-Right
  ];

  while (openSet.length > 0) {
    openSet.sort((a, b) => a.f - b.f);
    const current = openSet.shift();

    if (current.x === goal.x && current.y === goal.y) {
      const path = [];
      let curr = current;
      while (curr.parent !== null) {
        path.push({ x: curr.x, y: curr.y });
        curr = curr.parent;
      }
      return path.reverse();
    }

    closedSet.add(key(current.x, current.y));

    for (const dir of directions) {
      const nx = current.x + dir.dx;
      const ny = current.y + dir.dy;

      if (!isWalkable(nx, ny) || closedSet.has(key(nx, ny))) {
        continue;
      }

      // 3. Prevent diagonal corner-cutting across blocked cardinal cells
      if (dir.dx !== 0 && dir.dy !== 0) {
        if (!isWalkable(current.x + dir.dx, current.y) || !isWalkable(current.x, current.y + dir.dy)) {
          continue;
        }
      }

      const gScore = current.g + dir.cost;
      const existing = openSet.find((n) => n.x === nx && n.y === ny);

      if (!existing) {
        const hScore = heuristic({ x: nx, y: ny }, goal);
        openSet.push({
          x: nx,
          y: ny,
          g: gScore,
          h: hScore,
          f: gScore + hScore,
          parent: current,
        });
      } else if (gScore < existing.g) {
        existing.g = gScore;
        existing.f = gScore + existing.h;
        existing.parent = current;
      }
    }
  }

  return [];
}

getNearestWalkableCell(grid: number[][], targetCell: { x: number; y: number }, maxRadius = 60) {
  const cols = grid.length;
  const rows = grid[0].length;
  const isWalkable = (val: number | undefined) => val === 0 || val === 3;

  if (isWalkable(grid[targetCell.x]?.[targetCell.y])) {
    return targetCell;
  }

  const queue = [{ x: targetCell.x, y: targetCell.y, dist: 0 }];
  const visited = new Set<string>([`${targetCell.x},${targetCell.y}`]);
  const dirs = [
    [0, -1], [0, 1], [-1, 0], [1, 0],
    [-1, -1], [1, -1], [-1, 1], [1, 1],
  ];

  while (queue.length > 0) {
    const curr = queue.shift()!;
    const currVal = grid[curr.x]?.[curr.y];

    if (isWalkable(currVal)) {
      return { x: curr.x, y: curr.y };
    }

    if (curr.dist >= maxRadius) continue;

    for (const [dx, dy] of dirs) {
      const nx = curr.x + dx;
      const ny = curr.y + dy;
      const key = `${nx},${ny}`;
      const nextVal = grid[nx]?.[ny];

      const canStep =
        nextVal === 0 ||
        nextVal === 2 ||
        nextVal === 3 ||
        (currVal === 1 && nextVal === 1);

      if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && !visited.has(key) && canStep) {
        visited.add(key);
        queue.push({ x: nx, y: ny, dist: curr.dist + 1 });
      }
    }
  }

  let fallbackCell = null;
let bestDist = Infinity;

for (let dx = -maxRadius; dx <= maxRadius; dx++) {
  for (let dy = -maxRadius; dy <= maxRadius; dy++) {
    const nx = targetCell.x + dx;
    const ny = targetCell.y + dy;
    if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && isWalkable(grid[nx][ny])) {
      const dist = Math.hypot(dx, dy);
      if (dist < bestDist) {
        bestDist = dist;
        fallbackCell = { x: nx, y: ny };
      }
    }
  }
}

return fallbackCell; 

//   return null;
}

toPixelWaypoints(gridPath, cellSize, entityHalfSize = 16) {
  return gridPath.map((node) => ({
    x: node.x * cellSize + cellSize / 2,
    y: node.y * cellSize + cellSize / 2,
  }));
}



    
}

export { CollisionBox }

