function teskariSon(num) {
  let teskari = num.toString().split('').reverse().join('');
  return parseInt(teskari);
}
let son1 = 12345;
let son2 = teskariSon(son1);
console.log(son2); 
