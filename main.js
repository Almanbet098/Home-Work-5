

let num = prompt("Введите число");
num = Number(num);

isNaN(num)
    ? alert("введите только числа")
    : num % 2 === 0
    ? alert("четное")
    : alert("нечетное");
