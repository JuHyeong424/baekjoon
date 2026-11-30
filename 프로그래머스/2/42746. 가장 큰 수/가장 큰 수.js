function solution(numbers) {
    if (numbers.length === 1) return String(numbers[0]);
    const zero = numbers.filter((value) => value !== 0);
    if (zero.length === 0) return String(0);
    
    const strings = numbers.map(value => String(value));
    // console.log(strings);
    strings.sort((a, b) => (a + b) - (b + a));
    // console.log(strings);
    
    let result = '';
    
    for (let i = strings.length - 1; i >= 0; i--) {
        result += strings[i];
    }
    
    return result;
}