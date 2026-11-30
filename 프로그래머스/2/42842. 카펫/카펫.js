// 카펫 가로, 세로 크기 순서대로 배열에 담아 반환
// width * height = brown + yellow
// yellow = (width-2) * (height - 2)

function solution(brown, yellow) {
    const square = brown + yellow;
    let width = 1;
    let height = square/width;
    const result = [];
    
    while (width < square) {
        if (square % width === 0) {
            let height = square/width;
            if ((width - 2) * (height - 2) === yellow) {
                if (width < height) {
                    result.push(height, width);
                } else {
                    result.push(width, height);
                }
                break;
            }
        }
        width += 1;
    }
    
    return result;
}