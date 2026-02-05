let numbers = [1, 22, 12, 8, 7, 9];
let result = [];
for (let i = 0; i < numbers.length; i++) {
    if (numbers[i] >= 10) {
        result.push(numbers[i]);
    }
}
if (result.length > 0) {
    console.log(result.join(" "));
} else {
    console.log("Không có số nào lớn hơn 10");
}