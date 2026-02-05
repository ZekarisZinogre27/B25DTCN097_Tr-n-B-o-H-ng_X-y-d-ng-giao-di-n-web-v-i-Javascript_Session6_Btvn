let maxLogin = 3;
let isLogin = false;
while (maxLogin > 0) {
    let username = prompt("Nhập tài khoản:");
    let password = prompt("Nhập mật khẩu:");
    if (username === "admin" && password === "12345") {
        console.log("Đăng nhập thành công!");
        isLogin = true;
        break;
    } else {
        maxLogin--;
        alert(`Sai thông tin! Còn ${maxLogin} lần`);
    }
}
if (!isLogin) {
    console.log("Tài khoản đã bị khóa");
} else {
    let libraries = ["Toán", "Văn", "Anh"];
    let running = true;
    while (running) {
        let choice = prompt(`
1. Nhập thêm lô sách mới
2. Hiển thị danh sách sách
3. Tìm kiếm sách
4. Cập nhật tên sách
5. Đảo ngược thứ tự kệ sách
6. Nhập kho từ nguồn khác
7. Thoát
Nhập lựa chọn (1-7):
        `);
        switch (choice) {
            case "1":
                let input = prompt("Nhập tên sách, phân cách bằng dấu phẩy:");
                let newBooks = input.split(",");
                for (let i = 0; i < newBooks.length; i++) {
                    libraries.push(newBooks[i]);
                }
                console.log(`Đã thêm ${newBooks.length} sách`);
                break;
            case "2":
                console.log("DANH SÁCH SÁCH:");
                for (let i = 0; i < libraries.length; i++) {
                    console.log(`${i + 1}. ${libraries[i]}`);
                }
                break;
            case "3":
                let findBook = prompt("Nhập tên sách cần tìm:");
                let index = libraries.indexOf(findBook);
                if (index !== -1) {
                    console.log(`Sách "${findBook}" ở vị trí ${index}`);
                } else {
                    console.log("Không tìm thấy");
                }
                break;
            case "4":
                let oldBook = prompt("Nhập tên sách cần sửa:");
                let pos = libraries.indexOf(oldBook);
                if (pos !== -1) {
                    let newBook = prompt("Nhập tên mới:");
                    libraries[pos] = newBook;
                    console.log("Cập nhật thành công");
                } else {
                    console.log("Sách không tồn tại");
                }
                break;
            case "5":
                libraries.reverse();
                console.log("Kệ sách sau khi đảo:");
                for (let i = 0; i < libraries.length; i++) {
                    console.log(`Index ${i}: ${libraries[i]}`);
                }
                break;
            case "6":
                let otherBooks = ["Sách Kỹ Năng", "Truyện Tranh"];
                libraries = libraries.concat(otherBooks);
                console.log("Đã gộp kho sách thành công");
                break;
            case "7":
                console.log("Hẹn gặp lại!");
                running = false;
                break;

            default:
                console.log("Lựa chọn không hợp lệ");
        }
    }
}