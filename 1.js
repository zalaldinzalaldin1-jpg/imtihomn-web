function task1() {
    let user = {name: "Ali", age: 17, color: "black"};
       for (let key in user) {
        console.log(key + ": " + user[key]);
       }
}
task1();