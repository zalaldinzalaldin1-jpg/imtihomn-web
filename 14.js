function rimSonlar(s) {
    const rimMap = {
        'I': 1,
        'V': 5,
        'X': 10,
        'L': 50,
        'C': 100,
        'D': 500,
        'M': 1000
    };
    let result = 0;
    for (let i = 0; i < s.length; i++) {
        const son1 = rimMap[s[i]];
        const son2 = rimMap[s[i + 1]];
        if (son2 && son1 < son2) {
            result -= son1;
        } else {
            result += son1;
        }
    }
    return result;
}
console.log(rimSonlar("IV"));    
console.log(rimSonlar("IX"));    
console.log(rimSonlar("LVIII")); 
