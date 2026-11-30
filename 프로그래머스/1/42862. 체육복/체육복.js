function solution(n, lost, reserve) {
    // 여벌 체육복이 있지만 도난당한 학생 제외
    const realLost = lost.filter(s => !reserve.includes(s));
    const realReserve = reserve.filter(s => !lost.includes(s));
    
    // 앞번호 학생부터 빌려주기 위해 정렬
    realLost.sort((a, b) => a - b);
    realReserve.sort((a, b) => a - b);
    
    // 체육복 빌려주기
    for (let i = 0; i < realReserve.length; i++) {
        const student = realReserve[i];
        
        if (realLost.includes(student - 1)) {
            realLost.splice(realLost.indexOf(student - 1), 1);
        } else if (realLost.includes(student + 1)) {
            realLost.splice(realLost.indexOf(student + 1), 1);
        }
    }
    
    // 전체 학생
    return n - realLost.length;
}