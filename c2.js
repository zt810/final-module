let n = Infinity;

let checkshh = () => {
    n = parseInt(prompt('nhap vao so nguyen duong n: '));
    if (isNaN(n) || n <= 1 || !Number.isInteger(n)) return false;

    n = Number(n);
    let sumGCD = 0;
    for (let i = 1; i <= n / 2; i++) {
        if (n % i == 0) {
            sumGCD += i; 
        }
    }

    return sumGCD === Number(n);
}

alert(checkshh());