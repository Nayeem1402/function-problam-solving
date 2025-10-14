// let num = 10;

// function prime(num){
//     if (num % 1 === 0 && num % num === 0 ){
//         console.log("its a prime number");
        
//     }
// else{
//     console.log("not a prime number");  
// } 
// }
// prime(num);

let num = 8;

function prime (num){
    if (num <=2 || num % 2 ===0){
        console.log("not a prime number");
    }
    else{
        console.log("its a prime number");
    }
}

prime(num);