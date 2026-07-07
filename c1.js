let array = [];

let mainFunction = () => {
    let n;
    while(true) {
        n = parseInt(prompt("Số lượng phần tử cần nhập vào mảng? (Không được quá 50 phần tử)"));
        if (isNaN(n) || n < 1) {
            alert("Số lượng phần tử không hợp lệ, nhhaap lại");
            continue;
        }

        if (n > 50) {
            alert("Số lượng phần tử không được vượt quá 50, nhaapj lại");
            continue;
        }

        break;
    }

    let i = 0;
    while (i < n) {
        let giatri = prompt(`Nhập phần tử thứ ${i + 1}:`);
        let so = parseInt(giatri);

        if (isNaN(so)) {
            alert('Gias trị không hợp lệ, nhap lai');
            continue
        }
        array.push(so);
        i++;
    }

    console.log("Mảng đã nhập:", array);
    alert("Mảng vừa nhập là: [" + array.join(", ") + "]");

    let tong = 0;
    let dem = 0;

    for (let i = 0; i < array.length; i++) {
        if (array[i] % 3 === 0) {
            tong += array[i];
            dem++;
        }
    }

    if (dem === 0) {
        alert("Trong mảng không có số nào chia hết cho 3.");
    } else {
        let tbc = tong / dem;
        alert(`Trung bình cộng các số chia hết cho 3 là: ${tbc}`);
    }
}

mainFunction();