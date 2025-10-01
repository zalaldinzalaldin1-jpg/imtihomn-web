function task17(str) {
  const words = str.split(" ");
  let maxLength = 0;
  for (let word of words) {
    if (word.length > maxLength) {
      maxLength = word.length;
    }
  }
  return maxLength;
}
const soz1 = "man JavaScript dasturlahs tilini yoktiraman !";
const soz2 = task17(soz1);
console.log(soz2);
