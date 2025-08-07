function toNumber(value) {
    var num = parseFloat(value);
    return isNaN(num) ? null : num;
}
function add(a, b) {
    return a + b;
}
function subtract(a, b) {
    return a - b;
}
function multiply(a, b) {
    return a * b;
}
function divide(a, b) {
    if (b === 0)
        return "Không thể chia cho 0";
    return a / b;
}
function power(base, exponent) {
    return Math.pow(base, exponent);
}
function sqrt(base, root) {
    if (root === 0)
        return "Không thể lấy căn bậc 0";
    return Math.pow(base, 1 / root);
}
function factorial(n) {
    if (n < 0 || !Number.isInteger(n))
        return "Chỉ tính giai thừa số nguyên không âm";
    var result = 1;
    for (var i = 2; i <= n; i++)
        result *= i;
    return result;
}
function calculate(op) {
    var input1 = document.getElementById("input1").value;
    var input2 = document.getElementById("input2").value;
    var num1 = toNumber(input1);
    var num2 = toNumber(input2);
    var resultField = document.getElementById("result");
    var result;
    switch (op) {
        case "+":
            if (num1 !== null && num2 !== null)
                result = add(num1, num2);
            else
                result = "Dữ liệu không hợp lệ";
            break;
        case "-":
            if (num1 !== null && num2 !== null)
                result = subtract(num1, num2);
            else
                result = "Dữ liệu không hợp lệ";
            break;
        case "*":
            if (num1 !== null && num2 !== null)
                result = multiply(num1, num2);
            else
                result = "Dữ liệu không hợp lệ";
            break;
        case "/":
            if (num1 !== null && num2 !== null)
                result = divide(num1, num2);
            else
                result = "Dữ liệu không hợp lệ";
            break;
        case "^":
            if (num1 !== null && num2 !== null)
                result = power(num1, num2);
            else
                result = "Dữ liệu không hợp lệ";
            break;
        case "√":
            if (num1 !== null && num2 !== null)
                result = sqrt(num1, num2);
            else
                result = "Dữ liệu không hợp lệ";
            break;
        case "!":
            if (num1 !== null)
                result = factorial(num1);
            else
                result = "Dữ liệu không hợp lệ";
            break;
        default:
            result = "Phép toán không hợp lệ";
    }
    resultField.textContent = "K\u1EBFt qu\u1EA3: ".concat(result);
}
