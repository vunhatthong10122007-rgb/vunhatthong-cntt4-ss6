let student = ["Quý", "Nam", "Lan", "Hùng", "Nam"];
console.log("danh sách tên học sinh:");
for (let i = 0; i <student.length ; i++) {
    console.log(`${i+1}.${student[i]}`);
}
console.log("danh sách tên học sinh đảo ngược:");
student.reverse();
for (let i = 0; i <student.length ; i++) {
    console.log(`${i+1}.${student[i]}`);
}

let name = ("Lan");
if (student.indexOf(name)){
    console.log("Tên Lan tồn tại trong mảng");
}else{
    console.log("Tên Lan không tồn tại trong mảng");
}



