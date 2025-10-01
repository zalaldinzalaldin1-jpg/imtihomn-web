function findDuplicates(arr) {
  let son1 = {};
  let son2 = [];
  for (let num of arr) {
    son1[num] = (son1[num] || 0) + 1;
  }
  for (let key in son1) {
    if (son1[key] > 1) {
      son2.push(Number(key));
    }
  }
  return son2;
}
let son3 = [1, 2, 3, 2, 4, 5, 1];
let son4 = findDuplicates(son3);
console.log(son4); 
