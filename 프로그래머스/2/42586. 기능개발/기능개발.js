function solution(progresses, speeds) {
    const date = [];
    
    for (let i = 0; i < progresses.length; i++) {
        let current = progresses[i];
        let plus = speeds[i];
        
        let count = 0;
        while (current < 100) {
            current += plus;
            count++;
        }
        
        date.push(count);
    }
        
    for (let i = 0; i < date.length - 1; i++) {
        if (date[i] > date[i + 1]) date[i + 1] = date[i];
    }
    
    console.log(date);
    
    const map = new Map();
    
    for (let i = 0; i < date.length; i++) {
        if (map.has(date[i])) {
            map.set(date[i], map.get(date[i]) + 1)
        } else {
            map.set(date[i], 1);
        }
    }
    
    console.log(map);
    
    const result = [];
    for (const value of map.values()) {
        result.push(value);
    }
    
    return result;
}