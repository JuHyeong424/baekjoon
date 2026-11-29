/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    const dx = [-1, 1, 0, 0];
    const dy = [0, 0, -1, 1];

    const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
    const queue = [];
    let head = 0;
    let count = 0;

    function bfs(y, x) {
        queue.push([y, x]);

        while (head < queue.length) {
            const [y, x] = queue[head++];

            for (let i = 0; i < 4; i++) {
                const nx = x + dx[i];
                const ny = y + dy[i];

                if (nx < 0 || nx >= cols || ny < 0 || ny >= rows) continue;
                if (visited[ny][nx]) continue;

                if (grid[ny][nx] === '1') {
                    queue.push([ny, nx]);
                }
                visited[ny][nx] = true;
            }
        }
    }

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === '1' && !visited[i][j]) {
                bfs(i, j);
                count++;
            }
        }
    }

    return count;
};