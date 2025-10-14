let num = 123456;

function reverseDigits(num) {
    let str = num.toString();
    // console.log(str);
    let reversedStr = str.split('').reverse().join('');
    let reversedNum = Number(reversedStr);  
    console.log(reversedNum);
}



reverseDigits(num);
console.log("ajhsld");
