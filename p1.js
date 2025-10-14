

let num = 12345;
function sumDigits(num) {
    
    if (!Number.isFinite(num)) return NaN;

    let n = Math.abs(Math.floor(num));
    let sum = 0;

    while (n > 0) {
        sum += n % 10;
        n = Math.floor(n / 10);
    }

    return sum;
}

 
console.log(sumDigits(num));         
 
//  use of chat gat 
// need an explanation of the code above
