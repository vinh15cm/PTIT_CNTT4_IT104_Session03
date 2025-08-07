function toNumber(value: string): number | null {
  const num = parseFloat(value);
  return isNaN(num) ? null : num;
}

function add(a: number, b: number): number {
  return a + b;
}

function subtract(a: number, b: number): number {
  return a - b;
}

function multiply(a: number, b: number): number {
  return a * b;
}

function divide(a: number, b: number): number | string {
  if (b === 0) return "Không thể chia cho 0";
  return a / b;
}

function power(base: number, exponent: number): number {
  return Math.pow(base, exponent);
}

function sqrt(base: number, root: number): number | string {
  if (root === 0) return "Không thể lấy căn bậc 0";
  return Math.pow(base, 1 / root);
}

function factorial(n: number): number | string {
  if (n < 0 || !Number.isInteger(n)) return "Chỉ tính giai thừa số nguyên không âm";
  let result = 1;
  for (let i = 2; i <= n; i++) result *= i;
  return result;
}

function calculate(op: string) {
  const input1 = (document.getElementById("input1") as HTMLInputElement).value;
  const input2 = (document.getElementById("input2") as HTMLInputElement).value;
  const num1 = toNumber(input1);
  const num2 = toNumber(input2);
  const resultField = document.getElementById("result")!;

  let result: number | string;

  switch (op) {
    case "+":
      if (num1 !== null && num2 !== null) result = add(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "-":
      if (num1 !== null && num2 !== null) result = subtract(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "*":
      if (num1 !== null && num2 !== null) result = multiply(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "/":
      if (num1 !== null && num2 !== null) result = divide(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "^":
      if (num1 !== null && num2 !== null) result = power(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "√":
      if (num1 !== null && num2 !== null) result = sqrt(num1, num2);
      else result = "Dữ liệu không hợp lệ";
      break;
    case "!":
      if (num1 !== null) result = factorial(num1);
      else result = "Dữ liệu không hợp lệ";
      break;
    default:
      result = "Phép toán không hợp lệ";
  }

  resultField.textContent = `Kết quả: ${result}`;
}
