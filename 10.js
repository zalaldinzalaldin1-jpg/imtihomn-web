function palindromTopish(str) {
    let a = str.toLowerCase().replace(/[^a-z0-9]/g, '');
    let b = a.split('').reverse().join('');
    return a === b;
}
console.log(palindromTopish("olma"));       
console.log(palindromTopish("anona"));     
console.log(palindromTopish("A roza upala na lapu Azora")); 
console.log(palindromTopish("Dilid"));