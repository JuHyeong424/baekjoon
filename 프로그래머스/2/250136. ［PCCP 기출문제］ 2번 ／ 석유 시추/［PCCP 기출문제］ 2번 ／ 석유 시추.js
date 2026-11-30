/*
상하좌우 방향 배열 만들기
BFS 함수 만들기
BFS에서 석유 덩어리 크기 count 구하기
BFS에서 석유 덩어리가 포함된 열을 Set으로 수집하기
BFS가 끝난 후 oilByColumn에 크기 누적하기
최댓값 반환하기
*/

function solution(land) {
    const rows = land.length;
    const cols = land[0].length;
    
    const visited = Array.from({ length: rows }, () => Array(cols).fill(false));
    
    const dx = [-1, 1, 0, 0];
    const dy = [0, 0, -1, 1];
            
    function bfs(y, x) {
        const queue = [[y, x]];
        let head = 0;
        let count = 0;
        visited[y][x] = true;
        
        const columns = new Set();
        
        while (head < queue.length) {
            const [r, c] = queue[head++];
            columns.add(c);

            for (let i = 0; i < 4; i++) {
                const nr = r + dx[i];
                const nc = c + dy[i];

                if (nr < 0 || nr >= rows || nc < 0 || nc >= cols) continue;
                if (land[nr][nc] === 0) {
                    continue;
                }
                if (visited[nr][nc]) continue;

                queue.push([nr, nc]);
                visited[nr][nc] = true;
            }
            count++;
        }
        return { count, columns };
    }
    
    const oilByColumn = Array(cols).fill(0);
    
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            if (land[i][j] === 1 && !visited[i][j]) {
                const { count, columns } = bfs(i, j);

                for (const col of columns) {
                    oilByColumn[col] += count;
                }
            }
        }
    }
    
    return Math.max(...oilByColumn);
}