/**
 * @param {character[][]} grid
 * @return {number}
 */
var numIslands = function(grid) {
    const rows = grid.length;
    const cols = grid[0].length;

    const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
    let count = 0;

    function dfs(y, x) {
        if (y < 0 || y >= rows || x < 0 || x >= cols || visited[y][x] || grid[y][x] === '0') return;

        visited[y][x] = true;

        dfs(y + 1, x);
        dfs(y - 1, x);
        dfs(y, x + 1);
        dfs(y, x - 1);
    }

    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (grid[i][j] === '1' && !visited[i][j]) {
                dfs(i, j);
                count++;
            }
        }
    }

    return count;
};