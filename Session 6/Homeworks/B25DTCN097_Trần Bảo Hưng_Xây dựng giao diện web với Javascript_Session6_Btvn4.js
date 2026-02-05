let n = Number(prompt("Nhập số phần tử của mảng:"));
if (n === 0) {
    console.log("Không có ký tự số");
} else {
    let arr = [];
    let result = [];
    for (let i = 0; i < n; i++) {
        let char = prompt(`Nhập ký tự thứ ${i}:`);
        arr.push(char);
    }
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] >= '0' && arr[i] <= '9') {
            result.push(arr[i]);
        }
    }
    if (result.length > 0) {
        console.log(result.join(" "));
    } else {
        console.log("Không có ký tự số");
    }
}