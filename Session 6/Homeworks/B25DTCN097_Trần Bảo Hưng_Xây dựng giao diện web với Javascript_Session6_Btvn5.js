let n = Number(prompt("Nhập số phần tử của mảng:"));
if (n < 0) {
    console.log("Số lượng phần tử không được âm");
} else if (n === 0) {
    console.log("Mảng không có phần tử");
} else {
    let arr = [];
    let sum = 0;
    let hasNumber = false;
    for (let i = 0; i < n; i++) {
        let char = prompt(`Nhập ký tự thứ ${i}:`);
        arr.push(char);
    }
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] >= '0' && arr[i] <= '9') {
            sum += Number(arr[i]);
            hasNumber = true;
        }
    }
    if (hasNumber) {
        console.log(sum);
    } else {
        console.log("Không có phần tử nào là số");
    }
}