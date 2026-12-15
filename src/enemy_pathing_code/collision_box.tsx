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
        
        // console.log(`${xStart}: ${xEnd} : ${yStart} : ${yEnd}`)
        for(let x = xStart; x<xEnd; x++) {
            for (let y = yStart; y < yEnd; y++) {

                if (this.collisionGrid[x][y] === 0) {
                
                   this.collisionGrid[x][y] = 2; 
                }
            }
        }
    }


    tick() {
        this.getPaddingForStaticEntities()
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
        
    }

    findPathFromEntityToPlayer(entity) {
        let firstCubeX = Math.floor(entity.x/(Tile.TILE_WIDTH/6));
        let firstCubeY = Math.floor(entity.y/(Tile.TILE_HEIGHT/6));
        let player = this.handler.getEntityManager().getPlayer();
        let destinationCubeX = Math.floor(player.x/(Tile.TILE_WIDTH/6));
        let destinationCubeY = Math.floor(player.y/(Tile.TILE_HEIGHT/6));

        let dx = player.x - entity.x;
        let dy = player.y - entity.y;

        let start = {
            x: firstCubeX,
            y: firstCubeY
        }

        let goal = {
            x: destinationCubeX,
            y: destinationCubeY
        }

        let targetCell = this.getNearestWalkableCell(this.collisionGrid, goal);

        let path = this.aStar2(this.collisionGrid, start, targetCell);

        this.drawPathToCollisionGrid(path);

    }

    aStar(grid, start, goal) {
        const rows = grid.length;
        const cols = grid[0].length;

        // 1. Track nodes to visit (openSet) and visited node keys (closedSet)
        const openSet = [];
        const closedSet = new Set();

        const key = (x, y) => `${x},${y}`;
        const heuristic = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

        // Add starting node
        openSet.push({
            x: start.x,
            y: start.y,
            g: 0,
            h: heuristic(start, goal),
            f: heuristic(start, goal),
            parent: null,
        });

        // 2. Loop while there are still reachable cells to check
        while (openSet.length > 0) {
            // Pick the node with the lowest f score
            openSet.sort((a, b) => a.f - b.f);
            const current = openSet.shift();

            // 3. Goal reached: walk backward through `parent` pointers to build the path
            if (current.x === goal.x && current.y === goal.y) {
            const path = [];
            let curr = current;
            while (curr.parent !== null) {
                path.push({ x: curr.x, y: curr.y });
                curr = curr.parent;
            }
            return path.reverse(); // Return in order from first step to goal
            }

            closedSet.add(key(current.x, current.y));

            // 4. Check 4-directional neighbors (Up, Down, Left, Right)
            const neighbors = [
            { x: current.x, y: current.y - 1 },
            { x: current.x, y: current.y + 1 },
            { x: current.x - 1, y: current.y },
            { x: current.x + 1, y: current.y },
            ];

            for (const next of neighbors) {
            // Ignore out-of-bounds, blocked cells, or already-evaluated cells
            
            if (grid[next.y][next.x] === 1) {
                debugger;
            }

            if (
                next.x < 0 || next.x >= cols ||
                next.y < 0 || next.y >= rows ||
                grid[next.y][next.x] === 2 ||
                grid[next.y][next.x] === 1 || 
                closedSet.has(key(next.x, next.y))
            ) {
                continue;
            }

            const gScore = current.g + 1;
            const existing = openSet.find((n) => n.x === next.x && n.y === next.y);

            if (!existing) {
                // Discovered a new walkable tile
                const hScore = heuristic(next, goal);
                openSet.push({
                x: next.x,
                y: next.y,
                g: gScore,
                h: hScore,
                f: gScore + hScore,
                parent: current,
                });
            } else if (gScore < existing.g) {
                // Found a shorter route to a tile already in openSet
                existing.g = gScore;
                existing.f = gScore + existing.h;
                existing.parent = current;
            }
            }
        }

        return []; // No path exists
    }

    drawPathToCollisionGrid(path) {
        path.forEach((cell) => {
            this.collisionGrid[cell.x][cell.y] = 3;
        })
    }

aStar2(grid, start, goal) {
  // 1. Swap cols and rows to match grid[x][y]
  const cols = grid.length;
  const rows = grid[0].length;

  const openSet = [];
  const closedSet = new Set();
  const key = (x, y) => `${x},${y}`;
  const heuristic = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

  openSet.push({
    x: start.x,
    y: start.y,
    g: 0,
    h: heuristic(start, goal),
    f: heuristic(start, goal),
    parent: null,
  });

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

    const neighbors = [
      { x: current.x, y: current.y - 1 },
      { x: current.x, y: current.y + 1 },
      { x: current.x - 1, y: current.y },
      { x: current.x + 1, y: current.y },
    ];

    for (const next of neighbors) {
      if (
        next.x < 0 || next.x >= cols ||
        next.y < 0 || next.y >= rows ||
        // 2. Index as grid[next.x][next.y] instead of grid[next.y][next.x]
        grid[next.x][next.y] !== 0 ||
        closedSet.has(key(next.x, next.y))
      ) {
        continue;
      }

      const gScore = current.g + 1;
      const existing = openSet.find((n) => n.x === next.x && n.y === next.y);

      if (!existing) {
        const hScore = heuristic(next, goal);
        openSet.push({
          x: next.x,
          y: next.y,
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

getNearestWalkableCell(grid, targetCell, maxRadius = 6) {
  const cols = grid.length;
  const rows = grid[0].length;

  // Already walkable
  if (grid[targetCell.x]?.[targetCell.y] === 0) {
    return targetCell;
  }

  let bestCell = null;
  let bestDist = Infinity;

  for (let r = 1; r <= maxRadius; r++) {
    for (let dx = -r; dx <= r; dx++) {
      for (let dy = -r; dy <= r; dy++) {
        if (Math.abs(dx) !== r && Math.abs(dy) !== r) continue;

        const nx = targetCell.x + dx;
        const ny = targetCell.y + dy;

        // Check bounds and grid[nx][ny]
        if (nx >= 0 && nx < cols && ny >= 0 && ny < rows && grid[nx][ny] === 0) {
          const dist = Math.hypot(dx, dy);
          if (dist < bestDist) {
            bestDist = dist;
            bestCell = { x: nx, y: ny };
          }
        }
      }
    }
    if (bestCell) return bestCell;
  }

  return targetCell;
}


    
}

export { CollisionBox }

