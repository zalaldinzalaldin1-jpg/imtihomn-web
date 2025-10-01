function takrorlanuvchiSon(arr) {
    const son = new Set(); 
    for (let num of arr) {
        if (son.has(num)) {
            return num; 
        }
        son.add(num);
    }
    return null;
}
const son1 = [2, 5, 1, 3, 5, 1, 2];
const son2 = takrorlanuvchiSon(son1);
console.log(son2);
