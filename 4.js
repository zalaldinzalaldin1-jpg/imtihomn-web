function task4() {
    let student = { name: "Ali", grades: [85, 90, 78, 92, 88] };
    let [a, b, c, d, e] = student.grades;
    console.log((a=b=c=d=e),1/5);
}
task4();