class CongNhan {
    constructor(hoTen, ngaySinh, diaChi, luong, chucVu) {
        this.hoTen = hoTen;
        this.ngaySinh = ngaySinh;
        this.diaChi = diaChi;
        this.luong = Number(luong);
        this.chucVu = chucVu;
    }
}

let danhSachCongNhan = [
    new CongNhan("Trương Tấn C", "11-11-1999", "huế", 2000, "Abc"),
    new CongNhan("Trương Tấn A", "11-11-1997", "quảng nam", 2000, "Abc"),
    new CongNhan("Trương Tấn B", "11-11-1998", "đà nẵng", 2000, "Abc")
];

function getTen(hoTen) {
    let nameParts = hoTen.trim().split(" ");
    return nameParts[nameParts.length - 1].toLowerCase();
}


function displayWorkers() {
    const tableBody = document.getElementById("workerTableBody");
    tableBody.innerHTML = ""; 

    if (danhSachCongNhan.length === 0) {
        tableBody.innerHTML = `<tr><td colspan="6" style="text-align:center;">Chưa có dữ liệu công nhân.</td></tr>`;
        return;
    }

    danhSachCongNhan.sort((a, b) => {
        let tenA = getTen(a.hoTen);
        let tenB = getTen(b.hoTen);
        if (tenA !== tenB) {
            return tenA.localeCompare(tenB, 'vi');
        }
        return a.hoTen.localeCompare(b.hoTen, 'vi');
    });

    danhSachCongNhan.forEach((worker, index) => {
        let row = `<tr>
            <td>${index + 1}</td>
            <td>${worker.hoTen}</td>
            <td>${formatDate(worker.ngaySinh)}</td>
            <td>${worker.diaChi}</td>
            <td>${worker.luong.toLocaleString('vi-VN')} đ</td>
            <td>${worker.chucVu}</td>
        </tr>`;
        tableBody.innerHTML += row;
    });
}

function addNewWorker() {
    const hoTen = document.getElementById("fullName").value.trim();
    const ngaySinh = document.getElementById("birthDate").value;
    const diaChi = document.getElementById("address").value.trim();
    const luong = document.getElementById("salary").value;
    const chucVu = document.getElementById("position").value;

    if (!hoTen || !ngaySinh || !diaChi || !luong) {
        alert("nhập đầy đủ thông tin công nhân");
        return;
    }

    const newWorker = new CongNhan(hoTen, ngaySinh, diaChi, luong, chucVu);
    danhSachCongNhan.push(newWorker);

    displayWorkers();

    document.getElementById("fullName").value = "";
    document.getElementById("birthDate").value = "";
    document.getElementById("address").value = "";
    document.getElementById("salary").value = "";
}

function formatDate(dateString) {
    if (!dateString) return "";
    const [year, month, day] = dateString.split("-");
    return `${day}/${month}/${year}`;
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", displayWorkers);
} else {
    displayWorkers();
}