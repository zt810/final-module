let getInput = () => {
    let n = prompt('nhap thang, nam: ');
    return n;
}

function tinhSoNgayTrongThang(inputStr) {
    if (!inputStr || inputStr.length !== 7 || inputStr.charAt(2) !== '/') {
        return "Định dạng không đúng, nhập đúng định dạng MM/yyyy";
    }

    const parts = inputStr.split('/');
    const thangStr = parts[0];
    const namStr = parts[1];

    const thang = parseInt(thangStr, 10);
    const nam = parseInt(namStr, 10);

    if (isNaN(thang) || isNaN(nam)) {
        return "Định dạng không hợp lệ, thháng và năm phải là các chữ số.";
    }

    if (thang < 1 || thang > 12) {
        return "Tháng không hợp lệ, nhập từ 01 đến 12";
    }

    function laNamNhuan(y) {
        if ((y % 4 === 0 && y % 100 !== 0) || (y % 400 === 0)) {
            return true;
        }
        return false;
    }

    let soNgay;
    switch (thang) {
        case 1: case 3: case 5: case 7: case 8: case 10: case 12:
            soNgay = 31;
            break;
        case 4: case 6: case 9: case 11:
            soNgay = 30;
            break;
        case 2:
            if (laNamNhuan(nam)) {
                soNgay = 29;
            } else {
                soNgay = 28;
            }
            break;
    }

    return `Tháng ${thangStr}/${namStr} có ${soNgay} ngày.`;
}

let gettn = getInput();

alert(tinhSoNgayTrongThang(gettn));