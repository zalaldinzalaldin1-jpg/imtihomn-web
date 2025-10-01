function task7() {
    let son = prompt("son kiriting:");
    son = Number(son); 
    if (son > 0) {
        alert("sonning kvadrati: " + (son * son));
    } else if (son < 0) {
        alert("Manfiy son kiritildi");
    } else if (son === 0) {
        alert("Bu nol!");
    }
}
task7();
