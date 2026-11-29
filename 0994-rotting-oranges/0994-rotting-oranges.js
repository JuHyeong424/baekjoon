/**
 * @param {number[][]} grid
 * @return {number}
 */
var orangesRotting = function(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    const dx = [-1, 1, 0, 0];
    const dy = [0, 0, -1, 1];

    const queue = [];
    let head = 0;
    let count = 0;
    let fresh = 0;

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === 2) {
                queue.push([i, j]);
            } else if (grid[i][j] === 1) {
                fresh++;
            }
        }
    }

    while (head < queue.length && fresh > 0) {
        const size = queue.length - head;

        for (let j = 0; j < size; j++) {
            const [y, x] = queue[head++];

            for (let i = 0; i < 4; i++) {
                const nx = x + dx[i];
                const ny = y + dy[i];

                if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
                if (grid[ny][nx] !== 1) continue;

                grid[ny][nx] = 2;
                queue.push([ny, nx]);
                fresh--;
            }
        }
        count++;
    }

    return fresh !== 0 ? - 1 : count;
};