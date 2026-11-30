function solution(answers) {
    const first = [1, 2, 3, 4, 5];
    const second = [2, 1, 2, 3, 2, 4, 2, 5];
    const third = [3, 3, 1, 1, 2, 2, 4, 4, 5, 5];
    
    let firstCount = 0;
    let secondCount = 0;
    let thirdCount = 0;
    
    for (let i = 0; i < answers.length; i++) {
        if (answers[i] === first[i%first.length]) firstCount++;
        if (answers[i] === second[i%second.length]) secondCount++;
        if (answers[i] === third[i%third.length]) thirdCount++;
    }
    
    const counts = [firstCount, secondCount, thirdCount];
    const max = Math.max(...counts);
    const result = [];
    
    for (let i = 0; i < counts.length; i++) {
        if (counts[i] === max) result.push(i + 1);
    }
    
    return result;
}