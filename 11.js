function  task11() {
    let data = [1, "Jalaliddin", 5, "Abdulvahabov", 9, false];
    let sonlarniOlishKiskasi = data.filter(item => typeof item === 'number');
    console.log(sonlarniOlishKiskasi); 
}
task11();