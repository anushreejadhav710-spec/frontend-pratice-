let a = 0, b = 1, c;
for(let i=1; i<=10; i++){
    console.log(a)
    c = a+b;
    a = b;
    b = c;
}

let sum = 0;
for(let i=1; i<=10; i++){
    sum = sum + i //sum += i
}
console.log("sum of N natural number is:",sum)